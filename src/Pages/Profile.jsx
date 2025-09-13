import Navbar from "../components/Navbar";
import { Button } from "../components/ui/button";
import { Card } from "../components/ui/card";

const Profile = () => {
  return (
    <div className="flex">
      {/* Sidebar */}
      <Navbar />

      {/* Main content */}
      <main className="flex-1 ml-56 p-6 bg-gray-50 min-h-screen">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl font-bold text-center mb-10">
            My Government Profile
          </h2>

          <div className="flex flex-col md:flex-row gap-10">
            {/* Profile Photo Section */}
            <Card className="w-full md:w-1/3 p-6 flex flex-col items-center">
              <div className="h-48 w-48 rounded-lg bg-gray-200 flex items-center justify-center text-gray-500">
                Passport Style Photo
              </div>
            </Card>

            {/* Form Section */}
            <Card className="w-full md:w-2/3 p-6">
              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700">
                      Full Name
                    </label>
                    <input
                      type="text"
                      className="mt-1 block w-full border rounded px-3 py-2"
                      placeholder="Enter full name"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700">
                      Date of Birth
                    </label>
                    <input
                      type="date"
                      className="mt-1 block w-full border rounded px-3 py-2"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700">
                      Gender
                    </label>
                    <input
                      type="text"
                      className="mt-1 block w-full border rounded px-3 py-2"
                      placeholder="Enter gender"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700">
                      Government ID Number
                    </label>
                    <input
                      type="text"
                      className="mt-1 block w-full border rounded px-3 py-2"
                      placeholder="Enter government ID"
                    />
                  </div>

                  <div className="col-span-full">
                    <label className="block text-sm font-medium text-gray-700">
                      Street Address
                    </label>
                    <input
                      type="text"
                      className="mt-1 block w-full border rounded px-3 py-2"
                      placeholder="Enter street address"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700">
                      City
                    </label>
                    <input
                      type="text"
                      className="mt-1 block w-full border rounded px-3 py-2"
                      placeholder="Enter city"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700">
                      State
                    </label>
                    <input
                      type="text"
                      className="mt-1 block w-full border rounded px-3 py-2"
                      placeholder="Enter state"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700">
                      ZIP Code
                    </label>
                    <input
                      type="text"
                      className="mt-1 block w-full border rounded px-3 py-2"
                      placeholder="Enter ZIP code"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      className="mt-1 block w-full border rounded px-3 py-2"
                      placeholder="Enter phone number"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700">
                      Email Address
                    </label>
                    <input
                      type="email"
                      className="mt-1 block w-full border rounded px-3 py-2"
                      placeholder="Enter email address"
                    />
                  </div>
                </div>

                <div className="text-right">
                  <Button type="submit" size="lg">
                    Save Changes
                  </Button>
                </div>
              </form>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Profile;
