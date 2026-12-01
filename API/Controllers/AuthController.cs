using Microsoft.AspNetCore.Mvc;

namespace API.Controllers;

public class AuthController : Controller
{
    // GET
    public IActionResult Index()
    {
        return View();
    }
}