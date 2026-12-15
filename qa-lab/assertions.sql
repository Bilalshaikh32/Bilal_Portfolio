-- Expected after create, replay, conflict and missing-topic requests: (1, 1, 0).
SELECT COUNT(CASE WHEN id = :id THEN 1 END) AS matching_rows,
       COUNT(CASE WHEN id = :id AND topic = 'Synthetic website inquiry' THEN 1 END) AS original_topic_rows,
       COUNT(CASE WHEN id = (:id || '-invalid') THEN 1 END) AS rejected_rows
FROM inquiries;
