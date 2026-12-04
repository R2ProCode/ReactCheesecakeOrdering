using System;
using System.Collections.Generic;
using System.Text;

namespace ReactCheesecakeOrdering.Data
{
    public class CheesecakeOrder
    {
        public int Id { get; set; }
        public string CustomerName { get; set; }
        public string CustomerEmail { get; set; }
        public string BaseFlavor { get; set; }
        public string? Toppings { get; set; }
        public string? SpecialRequests { get; set; }
        public int Quantity { get; set; }
        public DateTime DeliveryDate { get; set; }
    }
}
