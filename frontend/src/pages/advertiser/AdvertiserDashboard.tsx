export default function AdvertiserDashboard() {
  return (
    <div className="flex min-h-screen bg-gray-100">

      {/* Sidebar */}
      <aside className="w-64 bg-white shadow-lg p-6">
        <h2 className="text-2xl font-bold mb-6 text-indigo-600">AdsTex</h2>

        <nav className="space-y-3">
          <a className="block p-2 rounded hover:bg-indigo-100">Dashboard</a>
          <a className="block p-2 rounded hover:bg-indigo-100">Create Campaign</a>
          <a className="block p-2 rounded hover:bg-indigo-100">Create Ad</a>
          <a className="block p-2 rounded hover:bg-indigo-100">View Campaigns</a>
        </nav>

        <button className="mt-8 w-full bg-red-500 text-white py-2 rounded-lg hover:bg-red-600">
          Logout
        </button>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8">

        <h1 className="text-3xl font-bold mb-6">Advertiser Dashboard</h1>

        {/* Stats Row */}
        <div className="grid grid-cols-3 gap-6">

          <div className="bg-white shadow-md p-6 rounded-xl">
            <h3 className="text-sm text-gray-500">Total Ads</h3>
            <p className="text-3xl font-bold mt-2">3</p>
          </div>

          <div className="bg-white shadow-md p-6 rounded-xl">
            <h3 className="text-sm text-gray-500">Active Ads</h3>
            <p className="text-3xl font-bold mt-2">3</p>
          </div>

          <div className="bg-white shadow-md p-6 rounded-xl">
            <h3 className="text-sm text-gray-500">Total Spend</h3>
            <p className="text-3xl font-bold mt-2">₹0</p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="mt-6 space-x-4">
          <button className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700">
            Create Campaign
          </button>

          <button className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700">
            Create Ad
          </button>

          <button className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700">
            View Campaigns
          </button>
        </div>
      </main>
    </div>
  );
}
