// ... existing code ...
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-gray-50 text-gray-500 text-xs uppercase tracking-wider">
                <th className="px-6 py-4 font-semibold">Applicant</th>
                <th className="px-6 py-4 font-semibold">Contact</th>
                <th className="px-6 py-4 font-semibold">Status</th>
                <th className="px-6 py-4 font-semibold">Applied Date</th>
                <th className="px-6 py-4 font-semibold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {APPLICANTS.map((applicant) => (
                <tr key={applicant.id} className="hover:bg-gray-50 transition">
                  <td className="px-6 py-4">
                    <div className="flex items-center space-x-3">
                      <img src={applicant.avatar} alt="" className="w-10 h-10 rounded-full bg-gray-100" />
                      <div>
                        <p className="font-bold text-gray-900">{applicant.name}</p>
                        <button className="text-xs text-blue-600 hover:underline flex items-center">
                          <FileText className="h-3 w-3 mr-1" /> View Resume
                        </button>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm space-y-1">
                      <p className="flex items-center text-gray-600"><Mail className="h-3 w-3 mr-2" /> {applicant.email}</p>
                      <p className="flex items-center text-gray-600"><Phone className="h-3 w-3 mr-2" /> {applicant.phone}</p>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-3 py-1 text-xs font-bold rounded-full ${
                      applicant.status === 'Shortlisted' ? 'bg-green-100 text-green-800' : 
                      applicant.status === 'Rejected' ? 'bg-red-100 text-red-800' : 'bg-yellow-100 text-yellow-800'
                    }`}>
                      {applicant.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-600">
                    {applicant.appliedDate}
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end space-x-2">
                      <button className="p-2 hover:bg-green-50 text-green-600 rounded-lg transition" title="Shortlist">
                        <CheckCircle className="h-5 w-5" />
                      </button>
                      <button className="p-2 hover:bg-blue-50 text-blue-600 rounded-lg transition" title="Schedule Interview">
                        <Calendar className="h-5 w-5" />
                      </button>
                      <button className="p-2 hover:bg-red-50 text-red-600 rounded-lg transition" title="Reject">
                        <XCircle className="h-5 w-5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
