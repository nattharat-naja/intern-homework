using System.Text.Json.Serialization;

namespace MyApi.Models
{
    public class Permission
    {
        public string PermissionId { get; set; } = null!;
        public string PermissionName { get; set; } = null!;

        [JsonIgnore]
        public List<UserPermission> UserPermissions { get; set; } = new();
    }
}