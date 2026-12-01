using Domain.Models;

namespace Application.Interfaces.Auth;

public interface ITokenService
{
    string CreateToken(User user, IEnumerable<string> roles);
}