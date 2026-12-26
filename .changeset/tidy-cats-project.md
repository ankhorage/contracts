---
'@ankhorage/contracts': minor
---

Add the optional `DataOperationConfig.failureDetail` declaration for explicitly matched HTTP
status-and-code failure details. It permits only typed integer, row-number list and allow-listed
reason-code projections; undeclared or malformed failure bodies remain generic diagnostics.
