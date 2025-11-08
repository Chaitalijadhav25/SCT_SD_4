// Function to extract product information from the DOM
function extractProductInfo() {
    const products = document.querySelectorAll('.product');
    const productData = [];

    products.forEach(product => {
        const name = product.querySelector('.name').textContent;
        const price = product.querySelector('.price').textContent;
        // Remove the $ symbol and convert to number for proper formatting
        const priceValue = price.replace('$', '');
        // Remove the star emoji for proper formatting
        const rating = product.querySelector('.rating').textContent.replace('⭐ ', '');
    

        productData.push({
            name: name.trim(),
            price: priceValue.trim(),
            rating: rating.trim()
        });
    });

    return productData;
}

// Function to convert data to CSV format
function convertToCSV(data) {
    // Add headers
    let csv = "Product Name,Price ($),Rating\n";
    
    // Add data rows
    data.forEach(item => {
        const row = [
            // Escape commas and quotes in the name
            `"${item.name.replace(/"/g, '""')}"`,
            item.price,
            item.rating
        ];
        csv += row.join(',') + '\n';
    });
    
    return csv;
}

// Add click event listener to the download button
document.getElementById('downloadBtn').addEventListener('click', () => {
    // Extract product information
    const productData = extractProductInfo();
    
    // Convert to CSV
    const csvContent = convertToCSV(productData);
    
    // Generate filename with current date
    const date = new Date().toISOString().split('T')[0];
    const fileName = `product_data_${date}.csv`;
    
    // Create and trigger download
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = fileName;
    link.click();
    
    // Clean up
    URL.revokeObjectURL(link.href);
});
