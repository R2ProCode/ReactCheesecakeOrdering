using Microsoft.EntityFrameworkCore;

namespace ReactCheesecakeOrdering.Data;

public class CheescakeOrderingDataContext : DbContext
{
    private readonly string _connectionString;

    public CheescakeOrderingDataContext(string connectionString)
    {
        _connectionString = connectionString;
    }

    protected override void OnConfiguring(DbContextOptionsBuilder optionsBuilder)
    {
        optionsBuilder.UseSqlServer(_connectionString);
    }
    
    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        foreach (var relationship in modelBuilder.Model.GetEntityTypes().SelectMany(e => e.GetForeignKeys()))
        {
            relationship.DeleteBehavior = DeleteBehavior.Restrict;
        }
    }

    public DbSet<CheesecakeOrder> CheesecakeOrders { get; set; }
}