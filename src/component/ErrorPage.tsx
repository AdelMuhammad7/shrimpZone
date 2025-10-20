import { useRouteError, isRouteErrorResponse } from "react-router-dom";

function ErrorPage() {
  const error = useRouteError();

  let errorMessage = "Something went wrong.";

  if (isRouteErrorResponse(error)) {
    // لما يكون الخطأ فيه status code مثل 404 أو 500
    errorMessage = `${error.status} - ${error.statusText}`;
  } else if (error instanceof Error) {
    // لما يكون خطأ JavaScript عادي
    errorMessage = error.message;
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-screen text-center px-4">
      <h1 className="text-4xl font-bold text-red-600 mb-4">Oops!</h1>
      <p className="text-lg text-gray-700 mb-2">Sorry, an unexpected error has occurred.</p>
      <p className="text-sm text-gray-500 italic">{errorMessage}</p>
      <a
        href="/"
        className="mt-6 inline-block bg-orange-600 text-white px-6 py-2 rounded hover:bg-orange-700 transition"
      >
        Back to Home
      </a>
    </div>
  );
}

export default ErrorPage;
