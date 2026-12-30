
using System;
using CourierManagement.Interfaces;

namespace CourierManagement.Services
{
    public class DeliveryService
    {
        public void Track(ITrackable shipment)
        {
            shipment.TrackShipment();

            Console.WriteLine(
                "Current Location: " +
                shipment.GetCurrentLocation()
            );
        }

        public void Deliver(IDeliverable shipment)
        {
            shipment.DeliverShipment();
        }

        public void ShowInsurance(IInsurable shipment)
        {
            shipment.DisplayInsuranceDetails();
        }

        public void UpdateStatus(
            IDeliverable shipment,
            string status)
        {
            shipment.UpdateDeliveryStatus(status);
        }
    }
}
