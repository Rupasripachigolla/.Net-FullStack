
using System;
using System.Collections.Generic;
using System.Linq;

namespace VehicleRentalSystem
{
    public class RentalService
    {
        // Method Overloading: Different Number of Parameters
        public decimal CalculateBill(decimal price)
        {
            return price;
        }

        public decimal CalculateBill(decimal price, int days)
        {
            return price * days;
        }

        public decimal CalculateBill(
            decimal price, int days, decimal discount)
        {
            decimal total = price * days;
            return total - (total * discount / 100);
        }

        // Method Overloading: Different Data Types
        public Vehicle SearchVehicle(int vehicleId, List<Vehicle> vehicles)
        {
            return vehicles.FirstOrDefault(
                v => v.VehicleId == vehicleId);
        }

        public Vehicle SearchVehicle(string vehicleName, List<Vehicle> vehicles)
        {
            return vehicles.FirstOrDefault(
                v => v.VehicleName.Equals(
                    vehicleName,
                    StringComparison.OrdinalIgnoreCase));
        }

        public List<Vehicle> SearchVehicle(
            decimal maximumRentalPrice, List<Vehicle> vehicles)
        {
            return vehicles.Where(
                v => v.RentalPricePerDay <= maximumRentalPrice).ToList();
        }

        // Method Overloading: Different Parameter Order
        public void DisplayBooking(int bookingId, string customerName)
        {
            Console.WriteLine($"Booking ID: {bookingId}");
            Console.WriteLine($"Customer: {customerName}");
        }

        public void DisplayBooking(string customerName, int bookingId)
        {
            Console.WriteLine($"Customer: {customerName}");
            Console.WriteLine($"Booking ID: {bookingId}");
        }

        // params Parameter
        public decimal CalculateTotalAdditionalCharges(params decimal[] charges)
        {
            decimal total = 0;

            foreach (decimal charge in charges)
            {
                total += charge;
            }

            return total;
        }

        // Optional Parameters
        public void BookVehicle(
            int vehicleId,
            string customerName,
            int rentalDays = 1,
            bool insuranceRequired = false,
            decimal discountPercentage = 0)
        {
            Console.WriteLine("\nBooking Information");
            Console.WriteLine($"Vehicle ID: {vehicleId}");
            Console.WriteLine($"Customer: {customerName}");
            Console.WriteLine($"Rental Days: {rentalDays}");
            Console.WriteLine($"Insurance: {insuranceRequired}");
            Console.WriteLine($"Discount: {discountPercentage}%");
        }

        // Named Arguments
        public void RegisterCustomer(
            string customerName,
            string email,
            string phoneNumber,
            int age,
            string city)
        {
            Console.WriteLine("\nCustomer Registration");
            Console.WriteLine($"Name: {customerName}");
            Console.WriteLine($"Email: {email}");
            Console.WriteLine($"Phone: {phoneNumber}");
            Console.WriteLine($"Age: {age}");
            Console.WriteLine($"City: {city}");
        }
    }
}
