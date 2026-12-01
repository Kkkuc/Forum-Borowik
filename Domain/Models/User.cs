using Microsoft.AspNetCore.Identity;

namespace Domain.Models;

public class User: IdentityUser<Guid>
{
    public string Nickname { get; set; } = string.Empty;
    
}