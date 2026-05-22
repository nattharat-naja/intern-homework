using System.Text.Json.Serialization;

namespace MyApi.Models
{
    public class User
    {
        public string UserId { get; set; } = null!;
        public string FirstName { get; set; } = null!;
        public string LastName { get; set; } = null!;
        public string Email { get; set; } = null!;
        public string Username { get; set; } = null!;

        public string? RoleId { get; set; }
        public Role? Role { get; set; }

        public DateTime CreatedDate { get; set; } = new DateTime();

        public List<UserPermission> UserPermissions { get; set; } = new();
    }
}