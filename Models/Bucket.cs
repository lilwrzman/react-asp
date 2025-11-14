using System.ComponentModel.DataAnnotations;

namespace react_asp.Models
{
    public class Bucket
    {
        [Key]
        public int Id { get; set; }

        [Required]
        [MaxLength(50)]
        public string Title { get; set; } = default!;

        [MaxLength(255)]
        public string? Description { get; set; }

        public DateTime? Target { get; set; }

        public bool IsDone { get; set; }
    }
}