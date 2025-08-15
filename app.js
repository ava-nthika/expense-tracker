document.addEventListener("DOMContentLoaded", function() {
    const ctx = document.getElementById('spendingChart').getContext('2d');
    new Chart(ctx, {
        type: 'pie',
        data: {
            labels: ['Food', 'Transport', 'Shopping', 'Others'],
            datasets: [{
                label: 'Spending',
                data: [300, 150, 200, 100], // Replace with dynamic values later
                backgroundColor: ['#ff6384', '#36a2eb', '#ffcd56', '#4bc0c0']
            }]
        }
    });
});
