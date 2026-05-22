using System.Text.Json.Serialization;

namespace MyApi.Models
{
    public class UserPermission
    {
        public string UserId { get; set; } = null!;
        public string PermissionId { get; set; } = null!;

        [JsonIgnore]
        public User User { get; set; } = null!;
        [JsonIgnore]
        public Permission Permission { get; set; } = null!;
    }
}