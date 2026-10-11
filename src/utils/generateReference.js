const generateReference = (prefix) => {
    return `${prefix}-${Date.now()}`;
};

export default generateReference;