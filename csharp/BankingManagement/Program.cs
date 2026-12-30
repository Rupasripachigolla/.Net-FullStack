
using System;
using System.Collections.Generic;

namespace BankingManagement
{
    // Transaction Class
    class Transaction
    {
        public int transactionId;
        public string transactionType;
        public decimal amount;
        public DateTime transactionDate;
        public decimal remainingBalance;

        public Transaction(int id, string type, decimal amt, decimal balance)
        {
            transactionId = id;
            transactionType = type;
            amount = amt;
            transactionDate = DateTime.Now;
            remainingBalance = balance;
        }

        public void Display()
        {
            Console.WriteLine($"Transaction ID     : {transactionId}");
            Console.WriteLine($"Transaction Type   : {transactionType}");
            Console.WriteLine($"Amount             : Rs. {amount}");
            Console.WriteLine($"Date and Time      : {transactionDate}");
            Console.WriteLine($"Remaining Balance  : Rs. {remainingBalance}");
            Console.WriteLine("--------------------------------------");
        }
    }

    // BankAccount Class
    class BankAccount
    {
        // Instance Variables
        public long accountNumber;
        public string accountHolderName = "";
        public decimal balance;
        public string accountType = "";
        public int age;
        public char gender;
        public bool isActive;

        // Static Variables
        public static string bankName = "ABC Bank";
        public static int totalAccounts = 0;
        public static int totalTransactions = 0;

        // Constant Fields
        public const decimal MINIMUM_BALANCE = 500;
        public const decimal MAXIMUM_WITHDRAWAL = 25000;

        // Readonly Field
        public readonly DateTime accountCreatedDate;

        // Private PIN
        private string accountPIN = "";

        // Transaction List
        public List<Transaction> transactions = new List<Transaction>();

        // Constructor
        public BankAccount()
        {
            accountCreatedDate = DateTime.Now;
        }

        // Read String Input
        public static string ReadText(string message)
        {
            string value;

            do
            {
                Console.Write(message);
                value = Console.ReadLine() ?? "";
            }
            while (string.IsNullOrWhiteSpace(value));

            return value.Trim();
        }

        // Read Integer Input
        public static int ReadInt(string message)
        {
            int value;

            while (true)
            {
                Console.Write(message);

                if (int.TryParse(Console.ReadLine(), out value))
                    return value;

                Console.WriteLine("Invalid input. Enter a valid number.");
            }
        }

        // Read Decimal Input
        public static decimal ReadDecimal(string message)
        {
            decimal value;

            while (true)
            {
                Console.Write(message);

                if (decimal.TryParse(Console.ReadLine(), out value))
                    return value;

                Console.WriteLine("Invalid amount. Try again.");
            }
        }

        // Read Long Input
        public static long ReadLong(string message)
        {
            long value;

            while (true)
            {
                Console.Write(message);

                if (long.TryParse(Console.ReadLine(), out value))
                    return value;

                Console.WriteLine("Invalid account number.");
            }
        }

        // Static Method: Validate Account Number
        public static bool ValidateAccountNumber(long number)
        {
            return number >= 1000000000 && number <= 9999999999;
        }

        // Create Account
        public void CreateAccount()
        {
            Console.WriteLine("\n========== CREATE BANK ACCOUNT ==========");

            long number;

            while (true)
            {
                number = ReadLong("Enter Account Number (10 digits): ");

                if (!ValidateAccountNumber(number))
                {
                    Console.WriteLine("Invalid account number.");
                    continue;
                }

                if (Program.accounts.Exists(a => a.accountNumber == number))
                {
                    Console.WriteLine("Account number already exists.");
                    continue;
                }

                break;
            }

            accountNumber = number;

            accountHolderName = ReadText("Enter Account Holder Name: ");

            age = ReadInt("Enter Age: ");

            // Console.Read() Demonstration
            Console.Write("Enter Gender (M/F): ");

            int genderInput = Console.Read();

            gender = (char)genderInput;

            Console.WriteLine($"\nGender Character: {gender}");
            Console.WriteLine($"Gender Integer Value: {genderInput}");

            // Consume remaining input
            Console.ReadLine();

            // Switch Statement
            Console.WriteLine("\nSelect Account Type:");
            Console.WriteLine("1. Savings Account");
            Console.WriteLine("2. Current Account");
            Console.WriteLine("3. Salary Account");

            int choice = ReadInt("Enter Choice: ");

            switch (choice)
            {
                case 1:
                    accountType = "Savings";
                    break;

                case 2:
                    accountType = "Current";
                    break;

                case 3:
                    accountType = "Salary";
                    break;

                default:
                    Console.WriteLine("Invalid choice. Savings selected.");
                    accountType = "Savings";
                    break;
            }

            balance = ReadDecimal("Enter Initial Deposit: ");

            while (balance < MINIMUM_BALANCE)
            {
                Console.WriteLine("Minimum balance must be Rs. 500.");
                balance = ReadDecimal("Enter Initial Deposit: ");
            }

            accountPIN = ReadText("Create Account PIN: ");

            isActive = true;

            totalAccounts++;

            Console.WriteLine("\nAccount Created Successfully!");

            DisplayAccountDetails();
        }

        // PIN Authentication
        public bool Authenticate()
        {
            int attempts = 0;

            while (attempts < 3)
            {
                string enteredPIN = ReadText("Enter Account PIN: ");

                if (enteredPIN == accountPIN)
                {
                    Console.WriteLine("Authentication Successful!");
                    Console.Clear();
                    return true;
                }
                else
                {
                    attempts++;

                    Console.WriteLine(
                        $"Incorrect PIN. Attempts left: {3 - attempts}");
                }
            }

            Console.WriteLine("Account Temporarily Locked.");

            return false;
        }

        // Deposit Method
        public void Deposit(decimal amount)
        {
            // if Statement
            if (!isActive)
            {
                Console.WriteLine("Account is inactive.");
                return;
            }

            // if-else Statement
            if (amount > 0)
            {
                decimal previousBalance = balance;

                // ref Parameter
                UpdateBalance(ref balance, amount);

                AddTransaction("Deposit", amount);

                Console.WriteLine("\n========== DEPOSIT DETAILS ==========");
                Console.WriteLine($"Previous Balance : Rs. {previousBalance}");
                Console.WriteLine($"Deposit Amount   : Rs. {amount}");
                Console.WriteLine($"Updated Balance  : Rs. {balance}");
                Console.WriteLine("Transaction Completed Successfully!");
            }
            else
            {
                Console.WriteLine("Deposit amount must be greater than zero.");
            }
        }

        // Withdraw Method
        public void Withdraw(decimal amount)
        {
            // Nested if-else Statements
            if (!isActive)
            {
                Console.WriteLine("Account is inactive.");
            }
            else
            {
                if (amount > 0)
                {
                    if (amount <= MAXIMUM_WITHDRAWAL)
                    {
                        if (balance >= amount)
                        {
                            if (balance - amount >= MINIMUM_BALANCE)
                            {
                                balance -= amount;

                                AddTransaction("Withdrawal", amount);

                                Console.WriteLine("\nWithdrawal Successful!");
                                Console.WriteLine($"Remaining Balance: Rs. {balance}");
                            }
                            else
                            {
                                Console.WriteLine(
                                    "Minimum balance of Rs. 500 must be maintained.");
                            }
                        }
                        else
                        {
                            Console.WriteLine("Insufficient Balance.");
                        }
                    }
                    else
                    {
                        Console.WriteLine(
                            "Maximum withdrawal limit is Rs. 25000.");
                    }
                }
                else
                {
                    Console.WriteLine("Amount must be greater than zero.");
                }
            }
        }

        // Check Balance
        public decimal CheckBalance()
        {
            if (!isActive)
            {
                Console.WriteLine("Account is inactive.");
                return 0;
            }

            return balance;
        }

        // Display Account Details
        public void DisplayAccountDetails()
        {
            Console.WriteLine("\n====================================");
            Console.WriteLine("         BANK ACCOUNT DETAILS");
            Console.WriteLine("====================================");

            Console.WriteLine($"Bank Name       : {bankName}");
            Console.WriteLine($"Account Number  : {accountNumber}");
            Console.WriteLine($"Account Holder  : {accountHolderName}");
            Console.WriteLine($"Account Type    : {accountType}");
            Console.WriteLine($"Account Balance : Rs. {balance}");
            Console.WriteLine($"Account Status  : {(isActive ? "Active" : "Inactive")}");
            Console.WriteLine($"Age             : {age}");
            Console.WriteLine($"Gender          : {gender}");
            Console.WriteLine($"Created Date    : {accountCreatedDate}");

            Console.WriteLine($"Customer Type   : {GetCustomerCategory()}");

            Console.WriteLine("====================================");
        }

        // Else-if Statement
        public string GetCustomerCategory()
        {
            if (balance >= 100000)
                return "Platinum";

            else if (balance >= 50000)
                return "Gold";

            else if (balance >= 10000)
                return "Silver";

            else
                return "Regular";
        }

        // Add Transaction
        private void AddTransaction(string type, decimal amount)
        {
            Transaction transaction = new Transaction(
                totalTransactions + 1,
                type,
                amount,
                balance
            );

            transactions.Add(transaction);

            totalTransactions++;
        }

        // Display Transaction History
        public void DisplayTransactions()
        {
            Console.WriteLine("\n========== TRANSACTION HISTORY ==========");

            if (transactions.Count == 0)
            {
                Console.WriteLine("No transactions available.");
                return;
            }

            // foreach Loop
            foreach (Transaction transaction in transactions)
            {
                if (transaction.amount <= 0)
                    continue;

                transaction.Display();
            }
        }

        // Process Multiple Deposits
        // continue Statement
        public void ProcessMultipleDeposits()
        {
            int count = ReadInt("How many deposits do you want to make? ");

            for (int i = 1; i <= count; i++)
            {
                decimal amount = ReadDecimal($"Enter Deposit {i}: ");

                if (amount <= 0)
                {
                    Console.WriteLine("Invalid amount. Skipping...");
                    continue;
                }

                Deposit(amount);
            }
        }

        // Switch Expression
        public decimal GetInterestRate()
        {
            return accountType switch
            {
                "Savings" => 4.0m,
                "Current" => 0.0m,
                "Salary" => 3.5m,
                _ => 0.0m
            };
        }

        // Calculate Interest
        public void CalculateInterest()
        {
            decimal rate = GetInterestRate();

            decimal interest = CalculateAnnualInterest(balance, rate);

            Console.WriteLine("\n========== INTEREST DETAILS ==========");
            Console.WriteLine($"Account Type      : {accountType}");
            Console.WriteLine($"Current Balance   : Rs. {balance}");
            Console.WriteLine($"Interest Rate     : {rate}%");
            Console.WriteLine($"Annual Interest   : Rs. {interest}");

            // for Loop
            decimal projectedBalance = balance;

            Console.WriteLine("\n5 YEAR BALANCE PROJECTION:");

            for (int year = 1; year <= 5; year++)
            {
                decimal yearlyInterest =
                    CalculateAnnualInterest(projectedBalance, rate);

                projectedBalance += yearlyInterest;

                Console.WriteLine(
                    $"Year {year}: Rs. {projectedBalance:F2}");
            }

            Console.WriteLine($"Original Balance: Rs. {balance}");
        }

        // Pass by Value
        public static decimal CalculateAnnualInterest(
            decimal amount, decimal rate)
        {
            decimal interest = (amount * rate) / 100;

            return interest;
        }

        // ref Parameter
        public static void UpdateBalance(
            ref decimal currentBalance, decimal amount)
        {
            Console.WriteLine($"Balance Before: Rs. {currentBalance}");

            currentBalance += amount;

            Console.WriteLine($"Balance After: Rs. {currentBalance}");
        }

        // out Parameter
        public static void CalculateLoanDetails(
            decimal loanAmount,
            decimal annualRate,
            int years,
            out decimal totalInterest,
            out decimal totalRepayment,
            out decimal monthlyInstallment)
        {
            totalInterest =
                (loanAmount * annualRate * years) / 100;

            totalRepayment = loanAmount + totalInterest;

            monthlyInstallment =
                totalRepayment / (years * 12);
        }

        // Fund Transfer
        public void TransferAmount(
            BankAccount receiver, decimal amount)
        {
            if (receiver == null || receiver == this)
            {
                Console.WriteLine("Invalid receiver account.");
                return;
            }

            if (!isActive || !receiver.isActive)
            {
                Console.WriteLine("Both accounts must be active.");
                return;
            }

            if (amount <= 0)
            {
                Console.WriteLine("Invalid transfer amount.");
                return;
            }

            if (balance - amount < MINIMUM_BALANCE)
            {
                Console.WriteLine(
                    "Insufficient balance or minimum balance violation.");
                return;
            }

            decimal previousBalance = balance;

            balance -= amount;
            receiver.balance += amount;

            AddTransaction("Transfer Sent", amount);

            receiver.AddTransaction("Transfer Received", amount);

            Console.WriteLine("\n========== TRANSFER DETAILS ==========");
            Console.WriteLine($"Sender            : {accountHolderName}");
            Console.WriteLine($"Receiver          : {receiver.accountHolderName}");
            Console.WriteLine($"Transfer Amount   : Rs. {amount}");
            Console.WriteLine($"Previous Balance  : Rs. {previousBalance}");
            Console.WriteLine($"Remaining Balance : Rs. {balance}");
            Console.WriteLine("Transfer Successful!");
        }

        // Static Method
        public static void DisplayBankName()
        {
            Console.WriteLine($"Welcome to {bankName}");
        }

        // Static Method
        public static void DisplayBankStatistics()
        {
            Console.WriteLine("\n========== BANK STATISTICS ==========");
            Console.WriteLine($"Bank Name          : {bankName}");
            Console.WriteLine($"Total Accounts     : {totalAccounts}");
            Console.WriteLine($"Total Transactions : {totalTransactions}");
        }
    }

    // Program Class
    class Program
    {
        // List of Bank Accounts
        public static List<BankAccount> accounts =
            new List<BankAccount>();

        // Read Menu Choice
        public static int ReadChoice()
        {
            int choice;

            while (true)
            {
                Console.Write("Enter your choice: ");

                if (int.TryParse(Console.ReadLine(), out choice))
                    return choice;

                Console.WriteLine("Invalid input. Enter a number.");
            }
        }

        // Read Amount
        public static decimal ReadAmount()
        {
            decimal amount;

            while (true)
            {
                Console.Write("Enter Amount: ");

                if (decimal.TryParse(Console.ReadLine(), out amount))
                    return amount;

                Console.WriteLine("Invalid amount.");
            }
        }

        // Static Method: Display Menu
        public static void DisplayMenu()
        {
            Console.WriteLine("\n====================================");
            Console.WriteLine("       BANKING MANAGEMENT SYSTEM");
            Console.WriteLine("====================================");
            Console.WriteLine("1. Create Bank Account");
            Console.WriteLine("2. Deposit Amount");
            Console.WriteLine("3. Withdraw Amount");
            Console.WriteLine("4. Check Balance");
            Console.WriteLine("5. Display Account Details");
            Console.WriteLine("6. Display Transaction History");
            Console.WriteLine("7. Calculate Interest");
            Console.WriteLine("8. Transfer Amount");
            Console.WriteLine("9. Display Bank Statistics");
            Console.WriteLine("10. Exit");
            Console.WriteLine("====================================");
        }

        // Select Account
        public static BankAccount? SelectAccount()
        {
            if (accounts.Count == 0)
            {
                Console.WriteLine("No accounts available.");
                return null;
            }

            Console.WriteLine("\nAvailable Accounts:");

            for (int i = 0; i < accounts.Count; i++)
            {
                Console.WriteLine(
                    $"{i + 1}. {accounts[i].accountHolderName} - " +
                    $"{accounts[i].accountNumber}");
            }

            int choice = ReadChoice();

            if (choice < 1 || choice > accounts.Count)
            {
                Console.WriteLine("Invalid account selection.");
                return null;
            }

            BankAccount selected = accounts[choice - 1];

            if (!selected.Authenticate())
                return null;

            return selected;
        }

        // Main Method
        static void Main(string[] args)
        {
            BankAccount.DisplayBankName();

            Console.WriteLine(
                "\nWelcome to Banking Management Application!");

            // Create Two BankAccount Objects
            BankAccount account1 = new BankAccount();
            BankAccount account2 = new BankAccount();

            Console.WriteLine("\nCREATE FIRST ACCOUNT");

            account1.CreateAccount();
            accounts.Add(account1);

            Console.WriteLine("\nCREATE SECOND ACCOUNT");

            account2.CreateAccount();
            accounts.Add(account2);

            // Instance Variable Demonstration
            Console.WriteLine("\n========== INSTANCE VARIABLES ==========");

            Console.WriteLine(
                $"Account 1 Holder: {account1.accountHolderName}");

            Console.WriteLine(
                $"Account 2 Holder: {account2.accountHolderName}");

            Console.WriteLine(
                $"Account 1 Balance: Rs. {account1.balance}");

            Console.WriteLine(
                $"Account 2 Balance: Rs. {account2.balance}");

            // Static Variable Demonstration
            Console.WriteLine("\n========== STATIC VARIABLES ==========");

            Console.WriteLine(
                $"Bank Name: {BankAccount.bankName}");

            Console.WriteLine(
                $"Total Accounts: {BankAccount.totalAccounts}");

            // out Parameter Demonstration
            Console.WriteLine("\n========== LOAN CALCULATION ==========");

            BankAccount.CalculateLoanDetails(
                100000,
                10,
                2,
                out decimal interest,
                out decimal repayment,
                out decimal installment
            );

            Console.WriteLine("Loan Amount: Rs. 100000");
            Console.WriteLine($"Total Interest: Rs. {interest}");
            Console.WriteLine($"Total Repayment: Rs. {repayment}");
            Console.WriteLine($"Monthly Installment: Rs. {installment}");

            // do-while Loop
            int choice;

            do
            {
                DisplayMenu();

                choice = ReadChoice();

                // switch Statement
                switch (choice)
                {
                    case 1:
                    {
                        BankAccount newAccount = new BankAccount();

                        newAccount.CreateAccount();

                        accounts.Add(newAccount);

                        break;
                    }

                    case 2:
                    {
                        BankAccount? account = SelectAccount();

                        if (account != null)
                        {
                            decimal amount = ReadAmount();

                            account.Deposit(amount);
                        }

                        break;
                    }

                    case 3:
                    {
                        BankAccount? account = SelectAccount();

                        if (account != null)
                        {
                            decimal amount = ReadAmount();

                            account.Withdraw(amount);
                        }

                        break;
                    }

                    case 4:
                    {
                        BankAccount? account = SelectAccount();

                        if (account != null)
                        {
                            Console.WriteLine(
                                $"Current Balance: Rs. {account.CheckBalance()}");
                        }

                        break;
                    }

                    case 5:
                    {
                        BankAccount? account = SelectAccount();

                        if (account != null)
                            account.DisplayAccountDetails();

                        break;
                    }

                    case 6:
                    {
                        BankAccount? account = SelectAccount();

                        if (account != null)
                            account.DisplayTransactions();

                        break;
                    }

                    case 7:
                    {
                        BankAccount? account = SelectAccount();

                        if (account != null)
                            account.CalculateInterest();

                        break;
                    }

                    case 8:
                    {
                        BankAccount? sender = SelectAccount();

                        if (sender == null)
                            break;

                        Console.WriteLine("\nSelect Receiver Account:");

                        for (int i = 0; i < accounts.Count; i++)
                        {
                            if (accounts[i] != sender)
                            {
                                Console.WriteLine(
                                    $"{i + 1}. {accounts[i].accountHolderName}");
                            }
                        }

                        int receiverChoice = ReadChoice();

                        if (receiverChoice < 1 ||
                            receiverChoice > accounts.Count)
                        {
                            Console.WriteLine("Invalid receiver selection.");
                            break;
                        }

                        BankAccount receiver =
                            accounts[receiverChoice - 1];

                        sender.TransferAmount(receiver, ReadAmount());

                        break;
                    }

                    case 9:
                    {
                        BankAccount.DisplayBankStatistics();

                        break;
                    }

                    case 10:
                    {
                        Console.WriteLine(
                            "\nThank you for using ABC Bank!");

                        break;
                    }

                    default:
                    {
                        Console.WriteLine(
                            "Invalid menu option. Please try again.");

                        break;
                    }
                }

            } while (choice != 10);

            // Console.ReadKey()
            Console.WriteLine("\nPress any key to exit...");

            Console.ReadKey();
        }
    }
}
