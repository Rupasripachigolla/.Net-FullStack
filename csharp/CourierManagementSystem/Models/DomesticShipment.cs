
using System;

namespace CourierManagement.Models
{
    public class DomesticShipment : Shipment
    {
        public decimal Distance { get; set; }
        public string State { get; set; }

        public DomesticShipment(
            string id,
            string sender,
            string receiver,
            string source,
            string destination,
            decimal weight,
            decimal distance,
            string state)
            : base(id, sender, receiver, source, destination, weight)
        {
            Distance = distance;
            State = state;
        }

        public override decimal CalculateDeliveryCharge()
        {
            return Weight * 50;
        }

        public override void DisplayShipmentDetails()
        {
            base.DisplayShipmentDetails();

            Console.WriteLine($"Distance       : {Distance} km");
            Console.WriteLine($"State          : {State}");
            Console.WriteLine("Shipment Type  : Domestic");
        }
    }
}
