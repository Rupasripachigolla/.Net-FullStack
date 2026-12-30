
using System;
using System.IO;
using CourierManagement.Models;
using CourierManagement.Interfaces;
using CourierManagement.Services;
using CourierManagement.Exceptions;
using CourierManagement.Utilities;

class Program
{
    static Customer?[] customers = new Customer?[100];
    static Shipment?[] shipments = new Shipment?[100];
    static TrackingDetails?[] tracking = new TrackingDetails?[100];

    static int customerCount = 0;
    static int shipmentCount = 0;
    static int trackingCount = 0;

    static int nextShipmentId = 1001;
    static ShipmentService shipmentService = new ShipmentService();
    static DeliveryService deliveryService = new DeliveryService();

    static void Main()
    {
        AddSampleCustomers();

        int choice;

        do
        {
            Console.WriteLine("\n========================================");
            Console.WriteLine("       COURIER AND LOGISTICS SYSTEM");
            Console.WriteLine("========================================");
            Console.WriteLine("1. Register Customer");
            Console.WriteLine("2. Book Domestic Shipment");
            Console.WriteLine("3. Book International Shipment");
            Console.WriteLine("4. Book Express Shipment");
            Console.WriteLine("5. Display All Shipments");
            Console.WriteLine("6. Track Shipment");
            Console.WriteLine("7. Calculate Delivery Charges");
            Console.WriteLine("8. Calculate Package Dimensions");
            Console.WriteLine("9. Update Delivery Status");
            Console.WriteLine("10. Cancel Shipment");
            Console.WriteLine("11. Display Shipment Statistics");
            Console.WriteLine("12. Exit");

            choice = InputHelper.ReadInt("Enter your choice: ");

            try
            {
                switch (choice)
                {
                    case 1: RegisterCustomer(); break;
                    case 2: BookShipment("Domestic"); break;
                    case 3: BookShipment("International"); break;
                    case 4: BookShipment("Express"); break;
                    case 5: DisplayAllShipments(); break;
                    case 6: TrackShipment(); break;
                    case 7: CalculateDeliveryCharges(); break;
                    case 8: CalculatePackageDimensions(); break;
                    case 9: UpdateStatus(); break;
                    case 10: CancelShipment(); break;
                    case 11: DisplayStatistics(); break;
                    case 12:
                        Console.WriteLine("Thank you for using Courier Management System!");
                        break;
                    default:
                        Console.WriteLine("Invalid menu choice.");
                        break;
                }
            }
            catch (InvalidWeightException ex)
            {
                Console.WriteLine("InvalidWeightException: " + ex.Message);
            }
            catch (InvalidDestinationException ex)
            {
                Console.WriteLine("InvalidDestinationException: " + ex.Message);
            }
            catch (ShipmentNotFoundException ex)
            {
                Console.WriteLine("ShipmentNotFoundException: " + ex.Message);
            }
            catch (DeliveryLimitExceededException ex)
            {
                Console.WriteLine("DeliveryLimitExceededException: " + ex.Message);
            }
            catch (Exception ex) when (
                ex is FormatException || ex is OverflowException)
            {
                Console.WriteLine("Input error: " + ex.Message);
            }
            catch (Exception ex)
            {
                Console.WriteLine("Unexpected error: " + ex.Message);
            }
            finally
            {
                Console.WriteLine("\nOperation completed.");
            }

        } while (choice != 12);
    }

    static void AddSampleCustomers()
    {
        customers[customerCount++] =
            new Customer(1, "Ravi Kumar", "ravi@gmail.com",
                         "9876543210", "Vijayawada");

        customers[customerCount++] =
            new Customer(2, "Sai Kumar", "sai@gmail.com",
                         "9876501234", "Hyderabad");
    }

    static void RegisterCustomer()
    {
        if (customerCount >= customers.Length)
            throw new Exception("Customer storage is full.");

        int id = customerCount + 1;

        string name = InputHelper.ReadString("Customer Name: ");
        string email = InputHelper.ReadString("Email: ");
        string phone = InputHelper.ReadString("Phone Number: ");
        string address = InputHelper.ReadString("Address: ");

        customers[customerCount++] =
            new Customer(id, name, email, phone, address);

        Console.WriteLine("Customer registered successfully.");
    }

    static void BookShipment(string type)
    {
        if (shipmentCount >= 20)
            throw new DeliveryLimitExceededException(
                "Daily shipment booking limit exceeded.");

        if (shipmentCount >= shipments.Length)
            throw new Exception("Shipment storage is full.");

        Console.WriteLine("\n--- " + type + " Shipment Booking ---");

        string sender = InputHelper.ReadString("Sender Name: ");
        string receiver = InputHelper.ReadString("Receiver Name: ");
        string source = InputHelper.ReadString("Source: ");
        string destination = InputHelper.ReadString("Destination: ");

        if (source.Equals(destination,
            StringComparison.OrdinalIgnoreCase))
        {
            throw new InvalidDestinationException(
                "Please provide a valid shipment destination.");
        }

        decimal weight = InputHelper.ReadDecimal("Package Weight (kg): ");

        if (weight <= 0 || weight > 50)
        {
            throw new InvalidWeightException(
                "Package weight must be greater than 0 and not exceed 50 kg.");
        }

        string id = "SH" + nextShipmentId++;

        Shipment shipment;

        if (type == "Domestic")
        {
            decimal distance = InputHelper.ReadDecimal("Distance (km): ");
            string state = InputHelper.ReadString("State: ");

            shipment = new DomesticShipment(
                id, sender, receiver, source, destination,
                weight, distance, state);
        }
        else if (type == "Express")
        {
            decimal distance = InputHelper.ReadDecimal("Distance (km): ");
            string state = InputHelper.ReadString("State: ");
            string priority = InputHelper.ReadString("Priority Level: ");
            int hours = InputHelper.ReadInt("Expected Delivery Hours: ");

            shipment = new ExpressShipment(
                id, sender, receiver, source, destination,
                weight, distance, state, priority, hours);
        }
        else
        {
            string country = InputHelper.ReadString("Destination Country: ");
            decimal customs = InputHelper.ReadDecimal("Customs Charge: ");
            decimal shipping = InputHelper.ReadDecimal("International Shipping Charge: ");

            shipment = new InternationalShipment(
                id, sender, receiver, source, destination,
                weight, country, customs, shipping);
        }

        shipments[shipmentCount++] = shipment;

        decimal deliveryCharge = shipment.CalculateDeliveryCharge();
        decimal insurance = 0;
        decimal customsCharge = 0;

        if (shipment is InternationalShipment international)
        {
            insurance = international.CalculateInsurance();
            customsCharge = international.CustomsCharge;

            IInsurable insurable = international;
            insurable.DisplayInsuranceDetails();

            ITrackable trackable = international;
            deliveryService.Track(trackable);
        }
        else if (shipment is ExpressShipment express)
        {
            ITrackable trackable = express;
            deliveryService.Track(trackable);
        }

        var bill = shipmentService.CalculateShipmentBill(
            deliveryCharge, insurance, customsCharge);

        Console.WriteLine("\n========== SHIPMENT BOOKING DETAILS ==========");
        shipment.DisplayShipmentDetails();

        Console.WriteLine("\n========== SHIPMENT INVOICE ==========");
        Console.WriteLine($"Base Delivery Charge : Rs. {deliveryCharge}");
        Console.WriteLine($"Insurance Charge     : Rs. {insurance}");
        Console.WriteLine($"Customs Charge       : Rs. {customsCharge}");
        Console.WriteLine($"Subtotal             : Rs. {bill.Subtotal}");
        Console.WriteLine($"GST (18%)            : Rs. {bill.GSTAmount}");
        Console.WriteLine($"Final Amount         : Rs. {bill.FinalAmount}");

        tracking[trackingCount++] = new TrackingDetails(
            id, source, "Booked", DateTime.Now);

        Console.WriteLine("\nShipment Booked Successfully!");
    }

    static Shipment FindShipment(string id)
    {
        for (int i = 0; i < shipmentCount; i++)
        {
            if (shipments[i]?.ShipmentId == id)
                return shipments[i]!;
        }

        throw new ShipmentNotFoundException(
            "Shipment not found. Please enter a valid shipment ID.");
    }

    static void DisplayAllShipments()
    {
        if (shipmentCount == 0)
        {
            Console.WriteLine("No shipments available.");
            return;
        }

        for (int i = 0; i < shipmentCount; i++)
        {
            shipments[i]?.DisplayShipmentDetails();
        }
    }

    static void TrackShipment()
    {
        string id = InputHelper.ReadString("Enter Shipment ID: ");
        Shipment shipment = FindShipment(id);

        if (shipment.DeliveryStatus == "Cancelled")
        {
            Console.WriteLine("This shipment has been cancelled.");
            return;
        }

        Console.WriteLine("Shipment Found.");

        if (shipment is ITrackable trackable)
        {
            deliveryService.Track(trackable);
        }
        else
        {
            Console.WriteLine("Current Location: " + shipment.Source);
        }

        shipmentService.DisplayTrackingInformation(shipment.ShipmentId);
    }

    static void CalculateDeliveryCharges()
    {
        Console.WriteLine("\n--- Method Overloading Demonstration ---");

        Console.WriteLine("Weight only: Rs. " +
            shipmentService.CalculateCharge(10));

        Console.WriteLine("Weight and distance: Rs. " +
            shipmentService.CalculateCharge(10, 100));

        Console.WriteLine("Weight, distance and insurance: Rs. " +
            shipmentService.CalculateCharge(10, 100, 200));

        Console.WriteLine("\n--- Late Binding Demonstration ---");

        Shipment[] examples =
        {
            new DomesticShipment("D1", "A", "B", "Vijayawada",
                "Hyderabad", 10, 300, "Andhra Pradesh"),

            new InternationalShipment("I1", "A", "B", "India",
                "USA", 10, "USA", 500, 1000),

            new ExpressShipment("E1", "A", "B", "Vijayawada",
                "Hyderabad", 10, 300, "Andhra Pradesh", "High", 24)
        };

        foreach (Shipment item in examples)
        {
            Console.WriteLine(
                item.GetType().Name + " Charge: Rs. " +
                item.CalculateDeliveryCharge());
        }
    }

    static void CalculatePackageDimensions()
    {
        decimal length = InputHelper.ReadDecimal("Length (cm): ");
        decimal width = InputHelper.ReadDecimal("Width (cm): ");
        decimal height = InputHelper.ReadDecimal("Height (cm): ");

        if (length <= 0 || width <= 0 || height <= 0)
            throw new ArgumentException("Dimensions must be positive.");

        PackageDimensions p1 =
            new PackageDimensions(length, width, height);

        PackageDimensions p2 = p1;

        p2.Length = p2.Length + 10;

        Console.WriteLine("\nOriginal Struct:");
        p1.DisplayDimensions();

        Console.WriteLine("\nCopied Struct:");
        p2.DisplayDimensions();

        IMeasurable measurable = p1;
        Console.WriteLine("Interface Volume: " +
            measurable.CalculateVolume());
    }

    static void UpdateStatus()
    {
        string id = InputHelper.ReadString("Enter Shipment ID: ");
        Shipment shipment = FindShipment(id);

        Console.WriteLine("1. Booked");
        Console.WriteLine("2. In Transit");
        Console.WriteLine("3. Out for Delivery");
        Console.WriteLine("4. Delivered");

        int choice = InputHelper.ReadInt("Select status: ");

        string status = choice switch
        {
            1 => "Booked",
            2 => "In Transit",
            3 => "Out for Delivery",
            4 => "Delivered",
            _ => throw new ArgumentException("Invalid status choice.")
        };

        shipment.UpdateDeliveryStatus(status);

        tracking[trackingCount++] = new TrackingDetails(
            id, shipment.Destination, status, DateTime.Now);

        Console.WriteLine("Shipment status updated.");
    }

    static void CancelShipment()
    {
        string id = InputHelper.ReadString("Enter Shipment ID: ");
        Shipment shipment = FindShipment(id);

        if (shipment.DeliveryStatus == "Delivered")
        {
            Console.WriteLine("Delivered shipment cannot be cancelled.");
            return;
        }

        shipment.UpdateDeliveryStatus("Cancelled");
        Console.WriteLine("Shipment cancelled successfully.");
    }

    static void DisplayStatistics()
    {
        var stats = shipmentService.GetShipmentStatistics(
            shipments!, shipmentCount);

        Console.WriteLine("\n========== SHIPMENT STATISTICS ==========");
        Console.WriteLine($"Total Shipments     : {stats.TotalShipments}");
        Console.WriteLine($"Delivered Shipments : {stats.DeliveredShipments}");
        Console.WriteLine($"Pending Shipments   : {stats.PendingShipments}");
        Console.WriteLine($"Cancelled Shipments : {stats.CancelledShipments}");

        // Tuple deconstruction
        var (total, delivered, pending, cancelled) = stats;

        Console.WriteLine("\nTuple Deconstruction:");
        Console.WriteLine($"{total}, {delivered}, {pending}, {cancelled}");

        // Record equality and with expression
        Customer c1 = new Customer(
            10, "Ravi Kumar", "ravi@gmail.com",
            "9876543210", "Vijayawada");

        Customer c2 = new Customer(
            10, "Ravi Kumar", "ravi@gmail.com",
            "9876543210", "Vijayawada");

        Console.WriteLine("\nRecord Equality: " + (c1 == c2));

        Customer c3 = c1 with { Address = "Hyderabad" };

        Console.WriteLine("Original Address: " + c1.Address);
        Console.WriteLine("Updated Address: " + c3.Address);
    }
}
