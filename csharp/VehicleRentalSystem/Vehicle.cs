
using System;

namespace VehicleRentalSystem
{
    public class Vehicle
    {
        // Instance Fields
        public int vehicleId;
        public string vehicleName;
        public string registrationNumber;
        public decimal rentalPricePerDay;
        public bool isAvailable;
        public bool IsAvailable
{
    get { return isAvailable; }
}

        // Static Fields
        public static string companyName;
        public static int totalVehicles;
        public static int totalBookings;
        public static decimal totalRevenue;

        // Constants
        public const decimal GST_RATE = 18;
        public const int MAX_RENTAL_DAYS = 30;

        // Readonly Field
        public readonly DateTime registrationDate;

        // Constructor: Static
        static Vehicle()
        {
            companyName = "ABC Vehicle Rentals";
            totalVehicles = 0;
            totalBookings = 0;
            totalRevenue = 0;

            Console.WriteLine("Vehicle Class Initialized.");
        }

        // Read-Only Property
        public int VehicleId { get; }

        // Read-Write Property
        public decimal RentalPricePerDay
        {
            get { return rentalPricePerDay; }
            set
            {
                if (value > 0)
                    rentalPricePerDay = value;
                else
                    Console.WriteLine("Rental price must be greater than zero.");
            }
        }

        // Auto Properties
        public string VehicleName { get; set; }
        public string VehicleColor { get; set; }

        // Init-Only Property
        public string RegistrationNumber { get; init; }

        // Rental Days
        public int RentalDays { get; set; }

        // Computed Properties
        public decimal TotalRentalAmount => RentalPricePerDay * RentalDays;

        public decimal GSTAmount => TotalRentalAmount * GST_RATE / 100;

        // Parameterless Constructor
        public Vehicle() : this(0, "Default Vehicle", 100)
        {
            Console.WriteLine("Parameterless Constructor Called.");
        }

        // Parameterized Constructor
        public Vehicle(int vehicleId, string vehicleName)
            : this(vehicleId, vehicleName, 1000)
        {
            Console.WriteLine("Two Parameter Constructor Called.");
        }

        // Parameterized Constructor
        public Vehicle(int vehicleId, string vehicleName, decimal rentalPricePerDay)
        {
            this.vehicleId = vehicleId;
            this.vehicleName = vehicleName;
            this.rentalPricePerDay = rentalPricePerDay;

            VehicleId = vehicleId;
            VehicleName = vehicleName;
            VehicleColor = "Not Specified";
            RegistrationNumber = "REG" + vehicleId;

            isAvailable = true;
            registrationDate = DateTime.Now;

            totalVehicles++;

            Console.WriteLine("Three Parameter Constructor Called.");
        }

        // Copy Constructor
        public Vehicle(Vehicle existingVehicle)
            : this(existingVehicle.vehicleId + 1000,
                   existingVehicle.vehicleName + " Copy",
                   existingVehicle.RentalPricePerDay)
        {
            VehicleColor = existingVehicle.VehicleColor;
            Console.WriteLine("Copy Constructor Called.");
        }

        // Display Vehicle Details
        public virtual void DisplayVehicleDetails()
        {
            Console.WriteLine("\n========== VEHICLE DETAILS ==========");
            Console.WriteLine($"Vehicle ID          : {VehicleId}");
            Console.WriteLine($"Vehicle Name        : {VehicleName}");
            Console.WriteLine($"Registration Number : {RegistrationNumber}");
            Console.WriteLine($"Rental Price/Day    : Rs. {RentalPricePerDay}");
            Console.WriteLine($"Vehicle Color       : {VehicleColor}");
            Console.WriteLine($"Registration Date   : {registrationDate}");
            Console.WriteLine($"Availability        : {(isAvailable ? "Available" : "Rented")}");
        }

        // Virtual Method
        public virtual decimal CalculateRental(int days)
        {
            return RentalPricePerDay * days;
        }

        // Rent Vehicle
        public void RentVehicle()
        {
            if (isAvailable)
            {
                isAvailable = false;
                Console.WriteLine("Vehicle rented successfully.");
            }
            else
            {
                Console.WriteLine("Vehicle is not available.");
            }
        }

        // Return Vehicle
        public void ReturnVehicle()
        {
            isAvailable = true;
            Console.WriteLine("Vehicle returned successfully.");
        }

        // Calculate Rental
        public decimal CalculateRentalAmount(int days)
        {
            return RentalPricePerDay * days;
        }

        // Update Rental Price
        public void UpdateRentalPrice(decimal price)
        {
            RentalPricePerDay = price;
        }

        // Static Method
        public static void DisplayCompanyDetails()
        {
            Console.WriteLine("\nCompany Name: " + companyName);
            Console.WriteLine("GST Rate: " + GST_RATE + "%");
        }

        // Static Method
        public static void DisplayStatistics()
        {
            Console.WriteLine("\n========== COMPANY STATISTICS ==========");
            Console.WriteLine($"Total Vehicles : {totalVehicles}");
            Console.WriteLine($"Total Bookings : {totalBookings}");
            Console.WriteLine($"Total Revenue  : Rs. {totalRevenue}");
        }
        public static void DisplayCompanyStatistics()
{
    DisplayStatistics();
}

        // Static Method
        public static decimal CalculateGST(decimal amount)
        {
            return amount * GST_RATE / 100;
        }

        // Static Method
        public static bool ValidateRentalDays(int days)
        {
            return days > 0 && days <= MAX_RENTAL_DAYS;
        }

        // out Parameter
        public static void CalculateRentalBill(
            decimal price,
            int days,
            out decimal baseAmount,
            out decimal gst,
            out decimal finalAmount)
        {
            baseAmount = price * days;
            gst = CalculateGST(baseAmount);
            finalAmount = baseAmount + gst;
        }

        // in Parameter
        public static void DisplayRentalPrice(in decimal price)
        {
            Console.WriteLine($"Rental Price Per Day: Rs. {price}");

            // price cannot be reassigned here because it is an in parameter.
        }
    }
}
