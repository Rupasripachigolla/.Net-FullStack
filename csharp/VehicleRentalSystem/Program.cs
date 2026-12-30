using System;
using System.Collections.Generic;
using System.Linq;
using VehicleRentalSystem;
class Program
{
    static List<Vehicle> vehicles = new List<Vehicle>();
    static List<Customer> customers = new List<Customer>();
    static List<Rental> bookings = new List<Rental>();

    static RentalService rentalService = new RentalService();

    static void Main(string[] args)
    {
        AddSampleVehicles();

        int choice;

        do
        {
            Console.WriteLine("\n========== VEHICLE RENTAL MANAGEMENT SYSTEM ==========");
            Console.WriteLine("1. Add Vehicle");
            Console.WriteLine("2. Display All Vehicles");
            Console.WriteLine("3. Display Available Vehicles");
            Console.WriteLine("4. Register Customer");
            Console.WriteLine("5. Search Vehicle");
            Console.WriteLine("6. Book Vehicle");
            Console.WriteLine("7. Return Vehicle");
            Console.WriteLine("8. Calculate Rental Bill");
            Console.WriteLine("9. Display Booking History");
            Console.WriteLine("10. Display Company Statistics");
            Console.WriteLine("11. Exit");
            Console.Write("Enter your choice: ");

            int.TryParse(Console.ReadLine(), out choice);

            switch (choice)
            {
                case 1:
                    AddVehicle();
                    break;

                case 2:
                    DisplayAllVehicles();
                    break;

                case 3:
                    DisplayAvailableVehicles();
                    break;

                case 4:
                    RegisterCustomer();
                    break;

                case 5:
                    SearchVehicle();
                    break;

                case 6:
                    BookVehicle();
                    break;

                case 7:
                    ReturnVehicle();
                    break;

                case 8:
                    CalculateRentalBill();
                    break;

                case 9:
                    DisplayBookingHistory();
                    break;

                case 10:
                    DisplayCompanyStatistics();
                    break;

                case 11:
                    Console.WriteLine("Thank you for using Vehicle Rental System!");
                    break;

                default:
                    Console.WriteLine("Invalid choice. Please try again.");
                    break;
            }

        } while (choice != 11);
    }

    static void AddSampleVehicles()
    {
        vehicles.Add(new Car(101, "Swift", 1500, 5, "Petrol", true));
        vehicles.Add(new Car(102, "Baleno", 1800, 5, "Petrol", false));

        vehicles.Add(new Bike(201, "Royal Enfield", 800, 350, true, 35));
        vehicles.Add(new Bike(202, "Pulsar", 600, 150, true, 45));

        vehicles.Add(new Truck(301, "Tata Truck", 4000, 5, 6, 1000));
        vehicles.Add(new Truck(302, "Ashok Leyland", 5000, 8, 10, 2000));
    }

    static int ReadInt(string message)
    {
        int value;

        while (true)
        {
            Console.Write(message);

            if (int.TryParse(Console.ReadLine(), out value))
                return value;

            Console.WriteLine("Please enter a valid number.");
        }
    }

    static decimal ReadDecimal(string message)
    {
        decimal value;

        while (true)
        {
            Console.Write(message);

            if (decimal.TryParse(Console.ReadLine(), out value))
                return value;

            Console.WriteLine("Please enter a valid amount.");
        }
    }

    static string ReadString(string message)
    {
        Console.Write(message);
        return Console.ReadLine() ?? "";
    }

    // 1. Add Vehicle
    static void AddVehicle()
    {
        Console.WriteLine("\n--- Add New Vehicle ---");

        int type = ReadInt("Select Vehicle Type (1-Car, 2-Bike, 3-Truck): ");

        int id = ReadInt("Enter Vehicle ID: ");
        string name = ReadString("Enter Vehicle Name: ");
        decimal price = ReadDecimal("Enter Rental Price Per Day: ");

        Vehicle? newVehicle = null;

        switch (type)
        {
            case 1:
                int seats = ReadInt("Enter Number of Seats: ");
                string fuel = ReadString("Enter Fuel Type: ");
                bool ac = ReadString("AC Available? (yes/no): ")
                    .Equals("yes", StringComparison.OrdinalIgnoreCase);

                newVehicle = new Car(id, name, price, seats, fuel, ac);
                break;

            case 2:
                int engine = ReadInt("Enter Engine Capacity: ");
                bool helmet = ReadString("Helmet Available? (yes/no): ")
                    .Equals("yes", StringComparison.OrdinalIgnoreCase);
                decimal mileage = ReadDecimal("Enter Mileage: ");

                newVehicle = new Bike(id, name, price, engine, helmet, mileage);
                break;

            case 3:
                decimal capacity = ReadDecimal("Enter Loading Capacity: ");
                int wheels = ReadInt("Enter Number of Wheels: ");
                decimal maxLoad = ReadDecimal("Enter Maximum Load: ");

                newVehicle = new Truck(id, name, price, capacity, wheels, maxLoad);
                break;

            default:
                Console.WriteLine("Invalid vehicle type.");
                break;
        }

        // Corrected Step 12: Add vehicle only when an object is created.
        if (newVehicle != null)
        {
            vehicles.Add(newVehicle);
            Console.WriteLine("Vehicle Added Successfully!");
        }
    }

    // 2. Display All Vehicles
    static void DisplayAllVehicles()
    {
        Console.WriteLine("\n--- All Vehicles ---");

        if (vehicles.Count == 0)
        {
            Console.WriteLine("No vehicles found.");
            return;
        }

        foreach (Vehicle vehicle in vehicles)
        {
            vehicle.DisplayVehicleDetails();
            Console.WriteLine("--------------------------------");
        }
    }

    // 3. Display Available Vehicles
    static void DisplayAvailableVehicles()
    {
        Console.WriteLine("\n--- Available Vehicles ---");

        var availableVehicles = vehicles.Where(v => v.IsAvailable).ToList();

        if (availableVehicles.Count == 0)
        {
            Console.WriteLine("No vehicles available.");
            return;
        }

        foreach (Vehicle vehicle in availableVehicles)
        {
            vehicle.DisplayVehicleDetails();
            Console.WriteLine("--------------------------------");
        }
    }

    // 4. Register Customer
    static void RegisterCustomer()
    {
        Console.WriteLine("\n--- Customer Registration ---");

        Customer customer = new Customer();

        string name = ReadString("Enter Customer Name: ");
        string email = ReadString("Enter Email: ");
        string phone = ReadString("Enter Phone Number: ");
        int age = ReadInt("Enter Age: ");
        string city = ReadString("Enter City: ");

        customer.RegisterCustomer(name, email, phone, age, city);

        customers.Add(customer);

        Console.WriteLine("Customer Registered Successfully!");
        customer.DisplayCustomer();
    }

    // 5. Search Vehicle
    static void SearchVehicle()
    {
        Console.WriteLine("\n--- Search Vehicle ---");
        Console.WriteLine("1. Search by Vehicle ID");
        Console.WriteLine("2. Search by Vehicle Name");
        Console.WriteLine("3. Search by Maximum Price");

        int option = ReadInt("Enter option: ");

        Vehicle? result = null;

        switch (option)
        {
            case 1:
                int id = ReadInt("Enter Vehicle ID: ");
                result = vehicles.FirstOrDefault(v => v.VehicleId == id);
                break;

            case 2:
                string name = ReadString("Enter Vehicle Name: ");
                result = vehicles.FirstOrDefault(v =>
                    v.VehicleName.Contains(name, StringComparison.OrdinalIgnoreCase));
                break;

            case 3:
                decimal price = ReadDecimal("Enter Maximum Price: ");
                result = vehicles.FirstOrDefault(v =>
                    v.RentalPricePerDay <= price);
                break;

            default:
                Console.WriteLine("Invalid option.");
                return;
        }

        if (result != null)
        {
            Console.WriteLine("Vehicle Found:");
            result.DisplayVehicleDetails();
        }
        else
        {
            Console.WriteLine("Vehicle Not Found.");
        }
    }

    // 6. Book Vehicle
    static void BookVehicle()
    {
        Console.WriteLine("\n--- Book Vehicle ---");

        if (customers.Count == 0)
        {
            Console.WriteLine("Please register a customer first.");
            return;
        }

        int customerIndex = ReadInt("Enter Customer Number (starting from 1): ") - 1;

        if (customerIndex < 0 || customerIndex >= customers.Count)
        {
            Console.WriteLine("Invalid customer number.");
            return;
        }

        int vehicleId = ReadInt("Enter Vehicle ID: ");

        Vehicle? vehicle = vehicles.FirstOrDefault(v => v.VehicleId == vehicleId);

        if (vehicle == null)
        {
            Console.WriteLine("Vehicle not found.");
            return;
        }

        if (!vehicle.IsAvailable)
        {
            Console.WriteLine("Vehicle is not available.");
            return;
        }

        int days = ReadInt("Enter Rental Days: ");

        if (!Vehicle.ValidateRentalDays(days))
        {
            Console.WriteLine("Invalid rental days.");
            return;
        }

        decimal baseAmount = vehicle.CalculateRental(days);

        decimal extraCharges = ReadDecimal("Enter Additional Charges (enter 0 if none): ");
        decimal discount = ReadDecimal("Enter Discount Amount (enter 0 if none): ");

        decimal taxableAmount = baseAmount + extraCharges - discount;

        if (taxableAmount < 0)
        {
            Console.WriteLine("Discount cannot exceed the rental amount and charges.");
            return;
        }

        decimal gst = Vehicle.CalculateGST(taxableAmount);
        decimal finalAmount = taxableAmount + gst;

        int bookingId = bookings.Count + 1;

        Rental rental = new Rental(
            bookingId,
            customers[customerIndex],
            vehicle,
            days,
            baseAmount,
            extraCharges,
            discount,
            gst,
            finalAmount
        );

        bookings.Add(rental);
        vehicle.RentVehicle();

        Console.WriteLine("\nVehicle Booked Successfully!");
        rental.DisplayBooking();
    }

    // 7. Return Vehicle
    static void ReturnVehicle()
    {
        Console.WriteLine("\n--- Return Vehicle ---");

        int vehicleId = ReadInt("Enter Vehicle ID: ");

        Vehicle? vehicle = vehicles.FirstOrDefault(v => v.VehicleId == vehicleId);

        if (vehicle == null)
        {
            Console.WriteLine("Vehicle not found.");
            return;
        }

        if (vehicle.IsAvailable)
        {
            Console.WriteLine("This vehicle is already available.");
            return;
        }

        vehicle.ReturnVehicle();

        Console.WriteLine("Vehicle Returned Successfully!");
    }

    // 8. Calculate Rental Bill
    static void CalculateRentalBill()
    {
        Console.WriteLine("\n--- Calculate Rental Bill ---");

        decimal price = ReadDecimal("Enter Price Per Day: ");
        int days = ReadInt("Enter Rental Days: ");

        if (!Vehicle.ValidateRentalDays(days))
        {
            Console.WriteLine("Invalid rental days.");
            return;
        }

        decimal subtotal = price * days;
        decimal gst = Vehicle.CalculateGST(subtotal);
        decimal total = subtotal + gst;

        Console.WriteLine("\n----- Rental Bill -----");
        Console.WriteLine($"Price Per Day: {price}");
        Console.WriteLine($"Rental Days: {days}");
        Console.WriteLine($"Subtotal: {subtotal}");
        Console.WriteLine($"GST: {gst}");
        Console.WriteLine($"Total Amount: {total}");
    }

    // 9. Display Booking History
    static void DisplayBookingHistory()
    {
        Console.WriteLine("\n--- Booking History ---");

        if (bookings.Count == 0)
        {
            Console.WriteLine("No bookings available.");
            return;
        }

        foreach (Rental booking in bookings)
        {
            booking.DisplayBooking();
            Console.WriteLine("--------------------------------");
        }
    }

    // 10. Display Company Statistics
    static void DisplayCompanyStatistics()
    {
        Console.WriteLine("\n--- Company Statistics ---");

        Vehicle.DisplayCompanyStatistics();
    }
}
