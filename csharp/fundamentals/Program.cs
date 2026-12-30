//Console.WriteLine("Hello, World!");
/*using StaticVariables;
StaticVariables.Tea.OrderTea();
namespace StaticVariables
{
    class Tea
    {
        static int orderCount;
        static int price=15;
       public static  void OrderTea()
        {
            orderCount=150;
            Console.WriteLine($"order count:{orderCount}");
            Console.WriteLine($"order count:{orderCount * price}");

        }
    }
}*/


namespace Conditional
{
    class AgeVaild
    {
        void checkAge(int age)
        {
            if(age>18 && age<25)
            {
                Console.WriteLine("young");
            }
            else if(age>25 && age<50){
                 Console.WriteLine("adult");
            }
            else{
                Console.WriteLine("old");
            }
           

        }
    }
}