using Microsoft.AspNetCore.Mvc;
using RentalServiceAPI.Data;
using RentalServiceAPI.Models;
using Microsoft.AspNetCore.Authorization;

namespace RentalServiceAPI.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class RentalItemController : ControllerBase
    {
        private readonly AppDbContext _context;

        public RentalItemController(AppDbContext context)
        {
            _context = context;
        }

        //GET: api/RentalItem
        [HttpGet]
        [AllowAnonymous]
        public ActionResult<IEnumerable<RentalItem>> GetAll()
        {
            return Ok(_context.RentalItems.ToList());
        }

        //GET: api/RentalItem/5
        [HttpGet("{id}")]
        [Authorize]
        public ActionResult<RentalItem> GetById(int id)
        {
            var item = _context.RentalItems.Find(id);
            if (item == null) return NotFound();
            return Ok(item);
        }

        //POST: api/RentalItem
        [HttpPost]
        [Authorize(Roles = "Admin")]
        public ActionResult<RentalItem> Create(RentalItem item)
        {
            _context.RentalItems.Add(item);
            _context.SaveChanges();
            return CreatedAtAction(nameof(GetById), new { id = item.Id }, item);
        }

        //PUT: api/RentalItem/5
        [HttpPut("{id}")]
        [Authorize(Roles = "Admin")]
        public IActionResult Update(int id, RentalItem updated)
        {
            var item = _context.RentalItems.Find(id);
            if (item == null) return NotFound();

            item.Name = updated.Name;
            item.Description = updated.Description;
            item.PricePerDay = updated.PricePerDay;
            item.IsAvailable = updated.IsAvailable;

            _context.SaveChanges();
            return NoContent();
        }

        //DELETE: api/RentalItem/5
        [HttpDelete("{id}")]
        [Authorize(Roles = "Admin")]
        public IActionResult Delete(int id)
        {
            var item = _context.RentalItems.Find(id);
            if (item == null) return NotFound();

            _context.RentalItems.Remove(item);
            _context.SaveChanges();
            return NoContent();
        }
    }
}
