using System.Security.Claims;
using Application.DTOs;
using Application.Interfaces;
using Domain.Models;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;

namespace API.Controllers;

[ApiController]
[Route("api/auth")]
public class AuthController(IAuthService authService) : ControllerBase
{
    [HttpPost("logout")]
    [Authorize]
    public async Task<IActionResult> Logout()
    {
        await authService.LogoutAsync();
        return Ok();
    }

    [HttpPost("register")]
    public async Task<IActionResult> Register(RegisterDto dto)
    {
        var result = await authService.RegisterAsync(dto);
        if (!result.Succeeded)
        {
            return BadRequest(result.Errors);
        }

        return Ok();
    }

    [HttpPost("login")]
    public async Task<IActionResult> Login(LoginDto dto)
    {
        var result = await authService.LoginAsync(dto);

        return result switch
        {
            { Succeeded: true } => Ok(),
            { IsLockedOut: true } => StatusCode(StatusCodes.Status423Locked, "Account is temporarily locked."),
            { IsNotAllowed: true } => StatusCode(StatusCodes.Status403Forbidden, "Login is forbidden."),
            { RequiresTwoFactor: true } => Unauthorized("Required two-factor authentication."),
            _ => Unauthorized("Incorrect login or password.")
        };
    }

    [HttpGet("me")]
    public async Task<IActionResult> Me()
    {
        var userId = User.FindFirstValue(ClaimTypes.NameIdentifier);
        if (userId != null)
        {
            return Ok(await authService.Me(userId));
        }

        return BadRequest();
    }
}