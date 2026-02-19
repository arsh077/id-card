export interface EmployeeData {
  fullName: string;
  designation: string;
  employeeId: string;
  phone: string;
  email: string;
  bloodGroup: string;
  address: string;
  profileImage: string | null;
  logoImage: string | null;
}

export const INITIAL_DATA: EmployeeData = {
  fullName: "Aditya Roy Kapur",
  designation: "Senior Legal Advisor",
  employeeId: "LSI-2024-042",
  phone: "+91 90072 99384",
  email: "contact@legalsuccessindia.com",
  bloodGroup: "O+",
  address: "8/5 Mominpore Road, Kolkata 700023",
  profileImage: "https://picsum.photos/400/400", // Placeholder
  logoImage: null,
};
