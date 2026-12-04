using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using ReactCheesecakeOrdering.Data;

namespace ReactCheesecakeOrdering.Web.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class CheesecakeOrdersController : ControllerBase
    {
        private readonly string _connectionString;
        public CheesecakeOrdersController(IConfiguration configuration)
        {
            _connectionString = configuration.GetConnectionString("ConStr");
        }

        [Route("getcheesecakeorders")]
        [HttpGet]
        public List<CheesecakeOrder> GetCheesecakeOrders()
        {
            Thread.Sleep(1000);
            var repo = new CheesecakeOrderRepository(_connectionString);
            return repo.GetCheesecakeOrders();
        }

        [Route("add")]
        [HttpPost]
        public void Add(CheesecakeOrder cheesecakeOrder)
        {
            var repo = new CheesecakeOrderRepository(_connectionString);
            repo.Add(cheesecakeOrder);
        }

        [Route("getcheesecakeorder")]
        [HttpGet]
        public CheesecakeOrder GetCheesecakeOrder(int id)
        {
            var repo = new CheesecakeOrderRepository(_connectionString);
            return repo.GetCheesecakeOrder(id);
        }

    }
}
