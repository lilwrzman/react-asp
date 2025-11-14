using Microsoft.AspNetCore.Mvc;

namespace react_asp.Controllers
{
    public class BucketController : Controller
    {
        public ActionResult Index()
        {
            return View();
        }
    }
}