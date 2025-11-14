using Microsoft.EntityFrameworkCore;
using react_asp.Models;

namespace react_asp.Data
{
    public class AppContext: DbContext
    {
        public AppContext(DbContextOptions<AppContext> options): base(options)
        { }
        
        public DbSet<Bucket> Buckets { get; set; }
    }
}