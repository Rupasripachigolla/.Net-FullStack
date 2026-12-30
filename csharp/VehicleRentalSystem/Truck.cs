
using System;

namespace VehicleRentalSystem
{
    public class Truck : Vehicle
    {
        public decimal LoadingCapacity { get; set; }
        public int NumberOfWheels { get; set; }
        public decimal MaximumLoad { get; set; }

        public Truck(int id, string name, decimal price,
            decimal capacity, int wheels, decimal maxLoad)
            : base(id, name, price)
        {
            LoadingCapacity = capacity;
            NumberOfWheels = wheels;
            MaximumLoad = maxLoad;
        }

        public override decimal CalculateRental(int days)
        {
            return base.CalculateRental(days) + 1000;
        }

        public override void DisplayVehicleDetails()
        {
            base.DisplayVehicleDetails();

            Console.WriteLine("Vehicle Type      : Truck");
            Console.WriteLine($"Loading Capacity  : {LoadingCapacity}");
            Console.WriteLine($"Number of Wheels  : {NumberOfWheels}");
            Console.WriteLine($"Maximum Load      : {MaximumLoad}");
        }
    }
}
