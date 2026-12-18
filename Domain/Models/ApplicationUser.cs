using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;

namespace Domain.Models;

[Index(nameof(NormalizedLogin), IsUnique = true)]
public class ApplicationUser : IdentityUser
{
    public string Login { get; set; } = string.Empty;
    public string NormalizedLogin { get; set; } = string.Empty;
}