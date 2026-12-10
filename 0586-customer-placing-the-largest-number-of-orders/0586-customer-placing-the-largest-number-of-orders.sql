WITH CustomerCounts AS (
    SELECT 
        customer_number,
        RANK() OVER (ORDER BY COUNT(order_number) DESC) AS rnk
    FROM Orders
    GROUP BY customer_number
)
SELECT customer_number
FROM CustomerCounts
WHERE rnk = 1;
