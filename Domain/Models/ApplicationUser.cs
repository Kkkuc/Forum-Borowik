using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;

namespace Domain.Models;

[Index(nameof(Login), IsUnique = true)]
public class ApplicationUser : IdentityUser
{
    public string Login { get; set; } = string.Empty;
}