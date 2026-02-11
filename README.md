I chose to embed the Log because logs are part of the transaction itself. 
They only make sense when viewed together with a specific transaction, 
such as when tracking changes, updates, or actions made on that record.
Since logs are small, limited, and rarely accessed on their own, 
embedding them allows the application to retrieve everything in one query,
making the system faster and simpler. Logs do not need to exist independently,
so embedding them keeps the data structure clean and efficient.

I chose to reference the Finance App User because a user is an independent
entity that can be connected to many transactions.
A single user may have income and expense records across different dates, 
categories, or accounts.
Referencing avoids repeating user information in every transaction,
which reduces data duplication and makes updates easier. If user details change, 
the update only needs to happen in one place. This approach also helps
the application scale better as the number of users and transactions grows.
