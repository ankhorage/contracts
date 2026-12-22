# Binding write sequences

`BindingInvocationSchedule` without `sequence` is the trailing debounce of one event binding, used
for reads: a newer event replaces the pending or running invocation.

`schedule.sequence` turns the same schedule into a member of a shared durable-write sequence, and
`awaitSequence` makes another invocation wait for it. Contracts validates only their structure. The
consumers are Runtime, which executes the semantics below, and Templates, which authors them.

```json
{
  "title": {
    "componentId": "title",
    "events": {
      "changeText": [
        {
          "target": {
            "capability": "api.drafts.update",
            "input": {
              "expectedRevision": { "capability": "state.editor", "path": "revision" },
              "values": { "capability": "state.editor", "path": "values" }
            },
            "schedule": {
              "kind": "debounce",
              "delayMs": 800,
              "sequence": { "capability": "state.editor", "path": "sequenceId" }
            }
          }
        }
      ]
    }
  },
  "publish": {
    "componentId": "publish",
    "events": {
      "press": [
        {
          "target": {
            "capability": "api.drafts.publish",
            "awaitSequence": { "capability": "state.editor", "path": "sequenceId" }
          }
        }
      ]
    }
  }
}
```

## Identity

- The identity is resolved when the event fires and must be a non-empty string. Otherwise the
  invocation is not dispatched and fails.
- Equal identities within one application instance form one sequence, across components, events and
  bindings. Authors include everything that separates editors, such as project and draft identity.

## Writes

- A sequence has at most one running and one pending invocation. A newer member replaces the pending
  one, including its dependent event actions, and restarts the delay.
- A running write is never aborted by a newer member. The pending member is dispatched after it has
  settled, not rejected as a concurrent operation.
- Inputs and `when` conditions of the latest member apply. Inputs are resolved at dispatch, after the
  previous write and its result slot have settled, so revision and values are current.
- Replacement does not merge inputs. Every member writes the complete editor state, read from state
  rather than from one event payload.
- Pending writes belong to the sequence, not to a component. Unmounting a component does not cancel
  them.

## Awaiting

- `awaitSequence` flushes the pending write without waiting for its delay and dispatches only after
  the sequence has settled successfully, including members added while waiting.
- If the latest write of the sequence failed, for example on a revision conflict, the awaiting
  invocation is not dispatched and its event fails observably. A failed write is not retried
  automatically; the next member writes the latest state again.
- A sequence with nothing pending, running or failed does not delay the invocation.
- Preview, publish, schedule, navigation and close invocations declare `awaitSequence` wherever they
  depend on the saved editor.
