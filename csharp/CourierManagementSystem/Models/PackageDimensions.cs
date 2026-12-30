using System;
using CourierManagement.Interfaces;

namespace CourierManagement.Models
{
    public struct PackageDimensions : IMeasurable
    {
        public decimal Length { get; set; }
        public decimal Width { get; set; }
        public decimal Height { get; set; }

        // Parameterized Constructor
        public PackageDimensions(
            decimal length,
            decimal width,
            decimal height)
        {
            Length = length;
            Width = width;
            Height = height;
        }

        // Calculate Volume
        public decimal CalculateVolume()
        {
            return Length * Width * Height;
        }

        // Calculate Volumetric Weight
        public decimal CalculateVolumetricWeight()
        {
            return CalculateVolume() / 5000;
        }

        // Display Dimensions
        public void DisplayDimensions()
        {
            Console.WriteLine("\n--- Package Dimensions ---");
            Console.WriteLine($"Length : {Length} cm");
            Console.WriteLine($"Width  : {Width} cm");
            Console.WriteLine($"Height : {Height} cm");
            Console.WriteLine($"Volume : {CalculateVolume()} cm³");
            Console.WriteLine($"Volumetric Weight : {CalculateVolumetricWeight()} kg");
        }
    }
}