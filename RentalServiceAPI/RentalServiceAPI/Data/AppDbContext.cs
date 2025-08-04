using Microsoft.EntityFrameworkCore;
using RentalServiceAPI.Models;

namespace RentalServiceAPI.Data
{
    public class AppDbContext : DbContext
    {
        public AppDbContext(DbContextOptions<AppDbContext>options) : base (options) { }

        public DbSet<User>Users { get; set; }
        public DbSet<RentalItem>RentalItems { get; set; }
    }
}
