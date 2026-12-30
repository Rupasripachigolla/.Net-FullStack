
using System;

namespace VehicleRentalSystem
{
    public class Rental
    {
        public int BookingId { get; set; }
        public Customer Customer { get; set; }
        public Vehicle Vehicle { get; set; }
        public int RentalDays { get; set; }

        public decimal BaseAmount { get; set; }
        public decimal AdditionalCharges { get; set; }
        public decimal Discount { get; set; }
        public decimal GST { get; set; }
        public decimal FinalAmount { get; set; }

        public DateTime BookingDate { get; set; }

        public Rental(int id, Customer customer, Vehicle vehicle,
            int days, decimal baseAmount, decimal extra,
            decimal discount, decimal gst, decimal finalAmount)
        {
            BookingId = id;
            Customer = customer;
            Vehicle = vehicle;
            RentalDays = days;
            BaseAmount = baseAmount;
            AdditionalCharges = extra;
            Discount = discount;
            GST = gst;
            FinalAmount = finalAmount;
            BookingDate = DateTime.Now;
        }

        public void DisplayBooking()
        {
            Console.WriteLine("\n========== RENTAL INVOICE ==========");
            Console.WriteLine($"Booking ID          : {BookingId}");
            Console.WriteLine($"Customer Name       : {Customer.CustomerName}");
            Console.WriteLine($"Vehicle Name        : {Vehicle.VehicleName}");
            Console.WriteLine($"Rental Days         : {RentalDays}");
            Console.WriteLine($"Base Rental Amount  : Rs. {BaseAmount}");
            Console.WriteLine($"Additional Charges  : Rs. {AdditionalCharges}");
            Console.WriteLine($"Discount            : Rs. {Discount}");
            Console.WriteLine($"GST                 : Rs. {GST}");
            Console.WriteLine($"Final Rental Amount : Rs. {FinalAmount}");
            Console.WriteLine($"Booking Date        : {BookingDate}");
            Console.WriteLine("====================================");
        }
    }
}
