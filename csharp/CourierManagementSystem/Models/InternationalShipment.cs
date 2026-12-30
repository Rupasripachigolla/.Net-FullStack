
using System;
using CourierManagement.Interfaces;

namespace CourierManagement.Models
{
    public class InternationalShipment :
        Shipment, ITrackable, IInsurable, IDeliverable
    {
        public string DestinationCountry { get; set; }
        public decimal CustomsCharge { get; set; }
        public decimal InternationalShippingCharge { get; set; }

        public InternationalShipment(
            string id,
            string sender,
            string receiver,
            string source,
            string destination,
            decimal weight,
            string country,
            decimal customs,
            decimal shipping)
            : base(id, sender, receiver, source, destination, weight)
        {
            DestinationCountry = country;
            CustomsCharge = customs;
            InternationalShippingCharge = shipping;
        }

        public override decimal CalculateDeliveryCharge()
        {
            return (Weight * 500) + CustomsCharge
                   + InternationalShippingCharge;
        }

        public override void DisplayShipmentDetails()
        {
            base.DisplayShipmentDetails();

            Console.WriteLine($"Country        : {DestinationCountry}");
            Console.WriteLine($"Customs Charge : Rs. {CustomsCharge}");
            Console.WriteLine($"Shipping Charge: Rs. {InternationalShippingCharge}");
            Console.WriteLine("Shipment Type  : International");
        }

        public void TrackShipment()
        {
            Console.WriteLine($"Tracking International Shipment: {ShipmentId}");
        }

        public string GetCurrentLocation()
        {
            return Destination;
        }

        public decimal CalculateInsurance()
        {
            return Weight * 20;
        }

        public void DisplayInsuranceDetails()
        {
            Console.WriteLine($"Insurance Charge: Rs. {CalculateInsurance()}");
        }

        public void DeliverShipment()
        {
            UpdateDeliveryStatus("Delivered");
            Console.WriteLine("International Shipment Delivered.");
        }

        public new void UpdateDeliveryStatus(string status)
        {
            base.UpdateDeliveryStatus(status);
        }
        
    }
}
