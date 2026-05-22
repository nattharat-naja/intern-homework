using System.Text.Json.Serialization;

namespace MyApi.Models
{
    public class Role
    {
        public string RoleId { get; set; } = null!;
        public string RoleName { get; set; } = null!;

        [JsonIgnore]
        public List<User> Users { get; set; } = new();
    }
}