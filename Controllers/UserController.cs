using Microsoft.AspNetCore.Mvc;

public class UserController : Controller
{
    public ActionResult Index()
    {
        var name = "Egy Dya Hermawan";

        ViewData["Name"] = name;

        return View();
    }
}