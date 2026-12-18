using Application.DTOs;
using Domain.Models;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;

namespace API.Controllers;

[ApiController]
[Route("api/auth")]
public class AuthController(
    SignInManager<ApplicationUser> signInManager
    // Here we can add "UserManager<ApplicationUser> userManager" and make our own endpoints. Now we have standard identity endpoints in Program.cs
)
    : ControllerBase
{
    [HttpPost("logout")]
    [Authorize]
    public async Task<IActionResult> Logout()
    {
        await signInManager.SignOutAsync();
        return Ok();
    }

    public async Task<IActionResult> Register(RegisterDto dto)
    {
        return Ok();
    }
}