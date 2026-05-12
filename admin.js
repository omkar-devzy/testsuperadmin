// Dummy super admin stub
function isSuperAdmin(user) {
  return user && user.role === "superadmin";
}

console.log(isSuperAdmin({ role: "superadmin" }));

module.exports = { isSuperAdmin };
