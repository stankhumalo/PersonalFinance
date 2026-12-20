using PersonalFinanceBudgeting.Models;

namespace PersonalFinanceBudgeting.API.Data
{
    // Demo accounts so a fresh database (local Docker or a hosted demo)
    // shows something straight away. Does nothing if accounts already exist.
    public static class DemoData
    {
        public static void SeedIfEmpty(ApplicationDbContext db)
        {
            if (db.Accounts.Any())
            {
                return;
            }

            db.Accounts.AddRange(
                new Account { UserID = 1, AccountType = "Checking", Balance = 1250.00m },
                new Account { UserID = 2, AccountType = "Saving", Balance = 3400.00m });

            db.SaveChanges();
        }
    }
}
