
using System;

namespace VehicleRentalSystem
{
    public class Bike : Vehicle
    {
        public int EngineCapacity { get; set; }
        public bool HelmetAvailable { get; set; }
        public decimal Mileage { get; set; }

        public Bike(int id, string name, decimal price,
            int capacity, bool helmet, decimal mileage)
            : base(id, name, price)
        {
            EngineCapacity = capacity;
            HelmetAvailable = helmet;
            Mileage = mileage;
        }

        public override decimal CalculateRental(int days)
        {
            return base.CalculateRental(days) + 100;
        }

        public override void DisplayVehicleDetails()
        {
            base.DisplayVehicleDetails();

            Console.WriteLine("Vehicle Type      : Bike");
            Console.WriteLine($"Engine Capacity   : {EngineCapacity} CC");
            Console.WriteLine($"Helmet Available  : {HelmetAvailable}");
            Console.WriteLine($"Mileage           : {Mileage} KM/L");
        }
    }
}
