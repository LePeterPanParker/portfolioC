// Question 4 – Converting ReviewList in React to FlatList in RN

export default function Q4() {
  return (
    <div className="question">
      <h2>Question 4: Converting ReviewList to FlatList</h2>

      <div className="question-text">
        <p>
          Here is the <code>ReviewList.jsx</code> component from the Movie Review App:
        </p>
        <pre><code>{`export default function ReviewList({ reviews }) {
  return (
    <div className="review-list">
      {reviews.map(r => (
        <div key={r.id} className="card">
          <strong>{r.title}</strong>
          <p>{r.body}</p>
          <small>Rating: {r.rating}/5</small>
        </div>
      ))}
    </div>
  )
}`}</code></pre>
        <p>
          Sketch how you would rewrite this component for React Native using{' '}
          <code>FlatList</code>. Your answer should show the <code>FlatList</code> props you
          would use (<code>data</code>, <code>keyExtractor</code>, <code>renderItem</code>)
          and replace the <code>div</code> and <code>p</code> elements with their React
          Native equivalents.
        </p>
      </div>
      <div className="answer">
        <h3>Your Answer</h3>
        <p className="todo">I would use flatlist instead of map to display reviews. data holds the reviews. KeyExtractor gives each review a unique key and renderItem displays reviews using View and Text.
        </p>
        <pre><code>{`import { FlatList, View, Text } from 'react-native'

export default function ReviewList({ reviews }) {
  return (
    <FlatList
      data={reviews}
      keyExtractor={(r) => r.id.toString()}
      renderItem={({ item: r }) => (
        <View style={styles.card}>
          <Text style={styles.cardTitle}>{r.title}</Text>
          <Text>{r.body}</Text>
          <Text>Rating: {r.rating}/5</Text>
        </View>
      )}
        const styles = StyleSheet.create({
          card: {
            padding: 16,
            margin: 8,
            backgroundColor: '#888',
          },
          cardTitle: {
            fontWeight: 'bold',
            fontSize: 16,
          },
        rating: {
          color: 'gray',
          fontSize: 13},
      })  
    />
  )
}`}</code></pre>
      </div>
    </div>
  )
}
