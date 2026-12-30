
using System;
using CourierManagement.Models;

namespace CourierManagement.Services
{
    public class ShipmentService
    {
        // Early Binding - Method Overloading

        public decimal CalculateCharge(double weight)
        {
            return (decimal)(weight * 50);
        }

        public decimal CalculateCharge(double weight, double distance)
        {
            return (decimal)(weight * 50 + distance * 2);
        }

        public decimal CalculateCharge(
            double weight,
            double distance,
            decimal insuranceCharge)
        {
            return (decimal)(weight * 50 + distance * 2)
                   + insuranceCharge;
        }

        // Named Tuple - Shipment Bill

        public (decimal Subtotal, decimal GSTAmount, decimal FinalAmount)
            CalculateShipmentBill(
                decimal deliveryCharge,
                decimal insuranceCharge,
                decimal customsCharge)
        {
            decimal subtotal = deliveryCharge
                               + insuranceCharge
                               + customsCharge;

            decimal gst = subtotal * 18 / 100;

            decimal finalAmount = subtotal + gst;

            return (subtotal, gst, finalAmount);
        }

        // Shipment Statistics

        public (
            int TotalShipments,
            int DeliveredShipments,
            int PendingShipments,
            int CancelledShipments)
            GetShipmentStatistics(Shipment?[] shipments, int count)
        {
            int delivered = 0;
            int pending = 0;
            int cancelled = 0;

            for (int i = 0; i < count; i++)
            {
                if (shipments[i]?.DeliveryStatus == "Delivered")
                    delivered++;
                else if (shipments[i]?.DeliveryStatus == "Cancelled")
                    cancelled++;
                else
                    pending++;
            }

            return (count, delivered, pending, cancelled);
        }

        // Dynamic Type

        public void DisplayTrackingInformation(dynamic information)
        {
            Console.WriteLine($"Value: {information}");
            Console.WriteLine($"Runtime Type: {information.GetType().Name}");
        }

        public void DemonstrateRecord(Customer customer)
        {
            Console.WriteLine(customer.ToString());

            Customer updated = customer with
            {
                Address = "Hyderabad"
            };

            Console.WriteLine($"Original Address: {customer.Address}");
            Console.WriteLine($"Updated Address: {updated.Address}");
        }
    }
}
