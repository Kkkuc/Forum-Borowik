# migrations

you need to install dotnet ef
```bash
dotnet tool install --global dotnet-ef
```
If you are using Visual Studio you can use diffrent tools but i don't remember which one


To create new migration:
```bash
cd API
dotnet ef migrations add <migration-name> --project ../Infrastructure
```

To update database
```bash
cd API
dotnet ef database update --project ../Infrastructure 
```

If we want to shorten a commend we need to add MigrationsAssembly (I guess, never tested it)

```Program.cs
builder.Services.AddDbContext<AppDbContext>(options =>
    options.UseNpgsql(
        builder.Configuration.GetConnectionString("DefaultConnection"),
        b => b.MigrationsAssembly("Infrastructure") // this line
    ));
```

```Api/Api.csproj
<EFMigrationsProject>..\Infrastructure\Infrastructure.csproj</EFMigrationsProject>
```

Then it should work like that:
```bash
cd API
dotnet ef migrations add <migration-name>
dotnet ef database update
```

To work through IDE do one of these


# Option 1
DO NOT COMMIT TO GIT
```appsettings.Development.json
{
  "Logging": {
    "LogLevel": {
      "Default": "Information",
      "Microsoft.AspNetCore": "Warning"
    }
  },
  "ConnectionStrings": {
    "DefaultConnection": "Host=localhost;Port=5432;Database=concert_ticket_manager;Username=your_user;Password=your_password"
  }
}
```

# Option 2
In this case, leave `appsettings.Development.json` untouched.

Write
```bash
cd API
dotnet user-secrets init
dotnet user-secrets set "ConnectionStrings:DefaultConnection" "Host=localhost;Port=5432;Database=<your_database_name>;Username=<your_user>;Password=<your_password>"
```

