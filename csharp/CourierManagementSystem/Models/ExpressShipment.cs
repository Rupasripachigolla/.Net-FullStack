
using System;
using CourierManagement.Interfaces;

namespace CourierManagement.Models
{
    public class ExpressShipment :
        DomesticShipment, ITrackable, IDeliverable
    {
        public string PriorityLevel { get; set; }
        public int ExpectedDeliveryHours { get; set; }

        public ExpressShipment(
            string id,
            string sender,
            string receiver,
            string source,
            string destination,
            decimal weight,
            decimal distance,
            string state,
            string priority,
            int hours)
            : base(id, sender, receiver, source, destination,
                   weight, distance, state)
        {
            PriorityLevel = priority;
            ExpectedDeliveryHours = hours;
        }

        public override decimal CalculateDeliveryCharge()
        {
            return base.CalculateDeliveryCharge() + 200;
        }

        public override void DisplayShipmentDetails()
        {
            base.DisplayShipmentDetails();

            Console.WriteLine($"Priority       : {PriorityLevel}");
            Console.WriteLine($"Expected Hours : {ExpectedDeliveryHours}");
            Console.WriteLine("Shipment Type  : Express");
        }

        public void TrackShipment()
        {
            Console.WriteLine($"Tracking Express Shipment: {ShipmentId}");
        }

        public string GetCurrentLocation()
        {
            return Source;
        }

        public void DeliverShipment()
        {
            UpdateDeliveryStatus("Delivered");
            Console.WriteLine("Express Shipment Delivered.");
        }

        public override void UpdateDeliveryStatus(string status)
        {
            base.UpdateDeliveryStatus(status);
        }
    }
}
