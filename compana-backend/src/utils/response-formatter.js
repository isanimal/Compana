function normalizeErrorItem(error) {
  if (typeof error === "string") {
    return { message: error };
  }

  if (error == null) {
    return null;
  }

  return error;
}

function formatErrors(errors) {
  if (errors == null) {
    return [];
  }

  const errorList = Array.isArray(errors) ? errors : [errors];

  return errorList.map(normalizeErrorItem).filter(Boolean);
}

function successResponse(message, data = {}) {
  return {
    success: true,
    message,
    data,
  };
}

function errorResponse(message, errors = []) {
  return {
    success: false,
    message,
    errors: formatErrors(errors),
  };
}

module.exports = {
  formatErrors,
  successResponse,
  errorResponse,
};
