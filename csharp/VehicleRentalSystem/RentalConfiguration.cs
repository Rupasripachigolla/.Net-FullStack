
namespace VehicleRentalSystem
{
    public class RentalConfiguration
    {
        public decimal SecurityDeposit { get; private set; }
        public int MaximumDays { get; private set; }

        // Private Constructor
        private RentalConfiguration()
        {
            SecurityDeposit = 1000;
            MaximumDays = 30;
        }

        // Static Factory Method
        public static RentalConfiguration CreateConfiguration()
        {
            return new RentalConfiguration();
        }

        public void DisplayConfiguration()
        {
            Console.WriteLine("\nRental Configuration");
            Console.WriteLine($"Security Deposit: Rs. {SecurityDeposit}");
            Console.WriteLine($"Maximum Rental Days: {MaximumDays}");
        }
    }
}
