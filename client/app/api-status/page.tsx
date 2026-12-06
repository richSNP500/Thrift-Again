
import { getApiHealth } from "@/lib/api";

export default async function ApiStatusPage() {
  try {
    const health = await getApiHealth();

    return (
      <main className="min-h-screen flex items-center justify-center bg-white p-6">
        <div className="w-full max-w-lg rounded-xl border border-gray-200 p-8 shadow-sm">
          <div className="mb-5 flex items-center gap-3">
            <div className="h-3 w-3 rounded-full bg-green-500" />

            <h1 className="text-2xl font-bold text-black">
              Thrift Again API
            </h1>
          </div>

          <p className="mb-6 text-gray-600">
            Your frontend successfully communicated with the backend.
          </p>

          <div className="space-y-3 rounded-lg bg-gray-50 p-4 text-sm">
            <p>
              <strong>API Status:</strong>{" "}
              {health.success ? "Operational" : "Unavailable"}
            </p>

            <p>
              <strong>Database:</strong> {health.database}
            </p>

            <p>
              <strong>Message:</strong> {health.message}
            </p>

            {health.environment && (
              <p>
                <strong>Environment:</strong> {health.environment}
              </p>
            )}
          </div>
        </div>
      </main>
    );
  } catch (error) {
    const message =
      error instanceof Error
        ? error.message
        : "Unknown connection error";

    return (
      <main className="flex min-h-screen items-center justify-center bg-white p-6">
        <div className="w-full max-w-lg rounded-xl border border-red-200 p-8">
          <h1 className="mb-4 text-2xl font-bold text-red-600">
            API Connection Failed
          </h1>

          <p className="text-gray-700">
            The frontend could not communicate with the backend.
          </p>

          <p className="mt-4 rounded-lg bg-red-50 p-4 text-sm text-red-700">
            {message}
          </p>
        </div>
      </main>
    );
  }
}
