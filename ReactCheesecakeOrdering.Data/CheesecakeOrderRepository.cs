using System;
using System.Collections.Generic;
using System.Text;

namespace ReactCheesecakeOrdering.Data
{
    public class CheesecakeOrderRepository
    {
        private readonly string _connectionString;

        public CheesecakeOrderRepository(string connectionString)
        {
            _connectionString = connectionString;
        }

        public List<CheesecakeOrder> GetCheesecakeOrders()
        {
            using var context = new CheescakeOrderingDataContext(_connectionString);
            return context.CheesecakeOrders.ToList();
        }

        public CheesecakeOrder GetCheesecakeOrder(int id)
        {
            using var context = new CheescakeOrderingDataContext(_connectionString);
            return context.CheesecakeOrders.FirstOrDefault(c => c.Id == id);
        }

        public void Add(CheesecakeOrder cheesecakeOrder)
        {
            using var context = new CheescakeOrderingDataContext(_connectionString);
            context.CheesecakeOrders.Add(cheesecakeOrder);
            context.SaveChanges();
        }
    }
}
