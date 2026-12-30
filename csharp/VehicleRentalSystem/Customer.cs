
using System.Linq;
using System;

namespace VehicleRentalSystem
{
    public class Customer
    {
        // Auto-Implemented Properties
        public string CustomerName { get; set; }
        public string CustomerEmail { get; set; }
        public string PhoneNumber { get; set; }

        public int Age { get; set; }
        public string City { get; set; }

        private string customerPin;

        // Write-Only Property
        public string CustomerPin
        {
            set
            {
                if (value.Length == 4 &&
                    value.All(char.IsDigit))
                {
                    customerPin = value;
                }
                else
                {
                    Console.WriteLine("PIN must contain exactly four digits.");
                }
            }
        }

        public Customer()
        {
            CustomerName = "";
            CustomerEmail = "";
            PhoneNumber = "";
            City = "";
        }

        public void RegisterCustomer(
            string customerName,
            string email,
            string phoneNumber,
            int age,
            string city)
        {
            CustomerName = customerName;
            CustomerEmail = email;
            PhoneNumber = phoneNumber;
            Age = age;
            City = city;

            Console.WriteLine("\nCustomer Registered Successfully!");
            DisplayCustomer();
        }

        public void DisplayCustomer()
        {
            Console.WriteLine($"Customer Name : {CustomerName}");
            Console.WriteLine($"Email         : {CustomerEmail}");
            Console.WriteLine($"Phone Number  : {PhoneNumber}");
            Console.WriteLine($"Age           : {Age}");
            Console.WriteLine($"City          : {City}");
        }
    }
}
