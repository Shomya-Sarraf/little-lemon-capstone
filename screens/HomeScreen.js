import React, { useState, useMemo } from 'react';
import {
  View, Text, StyleSheet, FlatList, TextInput,
  TouchableOpacity, SafeAreaView, Image, ScrollView,
} from 'react-native';

const MENU_ITEMS = [
  { id: '1', name: 'Bruschetta', category: 'Starters', price: '$7.99', description: 'Grilled bread rubbed with garlic and topped with fresh tomatoes, basil, and olive oil.', emoji: '🥖' },
  { id: '2', name: 'Hummus & Pita', category: 'Starters', price: '$6.99', description: 'Creamy chickpea hummus served with warm pita bread and a drizzle of olive oil.', emoji: '🫓' },
  { id: '3', name: 'Stuffed Grape Leaves', category: 'Starters', price: '$8.99', description: 'Tender grape leaves stuffed with rice, herbs, and lemon.', emoji: '🌿' },
  { id: '4', name: 'Greek Salad', category: 'Mains', price: '$12.99', description: 'Classic salad with tomatoes, olives, cucumbers, red onion, and feta cheese.', emoji: '🥗' },
  { id: '5', name: 'Lemon Pasta', category: 'Mains', price: '$14.99', description: 'Al dente pasta in a bright lemon butter sauce with capers and fresh herbs.', emoji: '🍝' },
  { id: '6', name: 'Grilled Salmon', category: 'Mains', price: '$19.99', description: 'Atlantic salmon fillet grilled to perfection, served with roasted vegetables.', emoji: '🐟' },
  { id: '7', name: 'Lamb Kebab', category: 'Mains', price: '$17.99', description: 'Tender marinated lamb skewers served with tzatziki and flatbread.', emoji: '🥙' },
  { id: '8', name: 'Baklava', category: 'Desserts', price: '$5.99', description: 'Layers of crispy phyllo pastry filled with nuts and sweet honey syrup.', emoji: '🍯' },
  { id: '9', name: 'Lemon Sorbet', category: 'Desserts', price: '$4.99', description: 'Refreshing house-made lemon sorbet, light and perfectly tart.', emoji: '🍋' },
  { id: '10', name: 'Lemonade', category: 'Drinks', price: '$3.99', description: 'Freshly squeezed lemonade with mint and a touch of honey.', emoji: '🥤' },
  { id: '11', name: 'Greek Coffee', category: 'Drinks', price: '$3.49', description: 'Traditional strong Greek coffee, served with a glass of cold water.', emoji: '☕' },
];

const CATEGORIES = ['All', 'Starters', 'Mains', 'Desserts', 'Drinks'];

function MenuItem({ item }) {
  return (
    <View style={styles.menuItem}>
      <View style={styles.menuItemInfo}>
        <Text style={styles.menuItemName}>{item.name}</Text>
        <Text style={styles.menuItemDesc} numberOfLines={2}>{item.description}</Text>
        <Text style={styles.menuItemPrice}>{item.price}</Text>
      </View>
      <View style={styles.menuItemImage}>
        <Text style={styles.menuItemEmoji}>{item.emoji}</Text>
      </View>
    </View>
  );
}

export default function HomeScreen({ navigation }) {
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');

  const filtered = useMemo(() => {
    return MENU_ITEMS.filter(item => {
      const matchCat = activeCategory === 'All' || item.category === activeCategory;
      const matchSearch = item.name.toLowerCase().includes(search.toLowerCase()) ||
        item.description.toLowerCase().includes(search.toLowerCase());
      return matchCat && matchSearch;
    });
  }, [search, activeCategory]);

  return (
    <SafeAreaView style={styles.safe}>
      {/* HEADER */}
      <View style={styles.header}>
        <Text style={styles.headerLogo}>🍋 Little Lemon</Text>
        <TouchableOpacity onPress={() => navigation.navigate('Profile')}>
          <View style={styles.profileBtn}>
            <Text style={styles.profileBtnText}>👤</Text>
          </View>
        </TouchableOpacity>
      </View>

      <FlatList
        data={filtered}
        keyExtractor={item => item.id}
        ListHeaderComponent={
          <>
            {/* HERO SECTION */}
            <View style={styles.hero}>
              <View style={styles.heroContent}>
                <Text style={styles.heroTitle}>Little Lemon</Text>
                <Text style={styles.heroCity}>Chicago</Text>
                <Text style={styles.heroDesc}>
                  We are a family owned Mediterranean restaurant, focused on traditional
                  recipes served with a modern twist. Serving Chicago since 1995.
                </Text>
              </View>
              <Text style={styles.heroEmoji}>🍋</Text>
            </View>

            {/* SEARCH BAR */}
            <View style={styles.searchContainer}>
              <Text style={styles.searchIcon}>🔍</Text>
              <TextInput
                style={styles.searchInput}
                placeholder="Search our menu..."
                value={search}
                onChangeText={setSearch}
                placeholderTextColor="#aaa"
              />
              {search.length > 0 && (
                <TouchableOpacity onPress={() => setSearch('')}>
                  <Text style={styles.clearBtn}>✕</Text>
                </TouchableOpacity>
              )}
            </View>

            {/* MENU BREAKDOWN */}
            <View style={styles.breakdownSection}>
              <Text style={styles.breakdownTitle}>ORDER FOR DELIVERY</Text>
              <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.catRow}>
                {CATEGORIES.map(cat => (
                  <TouchableOpacity
                    key={cat}
                    style={[styles.catChip, activeCategory === cat && styles.catChipActive]}
                    onPress={() => setActiveCategory(cat)}
                    activeOpacity={0.7}
                  >
                    <Text style={[styles.catChipText, activeCategory === cat && styles.catChipTextActive]}>
                      {cat}
                    </Text>
                  </TouchableOpacity>
                ))}
              </ScrollView>
            </View>

            <View style={styles.divider} />

            {filtered.length === 0 && (
              <View style={styles.empty}>
                <Text style={styles.emptyText}>No items found 🍽️</Text>
              </View>
            )}
          </>
        }
        renderItem={({ item }) => <MenuItem item={item} />}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        contentContainerStyle={{ paddingBottom: 20 }}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#fff' },

  // Header
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#fff',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  headerLogo: {
    fontSize: 20,
    fontWeight: '800',
    color: '#495E57',
  },
  profileBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: '#F4CE14',
    alignItems: 'center',
    justifyContent: 'center',
  },
  profileBtnText: { fontSize: 18 },

  // Hero
  hero: {
    backgroundColor: '#495E57',
    padding: 20,
    flexDirection: 'row',
    alignItems: 'center',
  },
  heroContent: { flex: 1, paddingRight: 10 },
  heroTitle: {
    fontSize: 32,
    fontWeight: '800',
    color: '#F4CE14',
  },
  heroCity: {
    fontSize: 18,
    color: '#fff',
    fontWeight: '600',
    marginBottom: 8,
  },
  heroDesc: {
    color: '#ddd',
    fontSize: 13,
    lineHeight: 20,
  },
  heroEmoji: { fontSize: 60 },

  // Search
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f0f0f0',
    margin: 14,
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  searchIcon: { fontSize: 16, marginRight: 6 },
  searchInput: {
    flex: 1,
    fontSize: 15,
    color: '#333',
  },
  clearBtn: { fontSize: 14, color: '#999', paddingLeft: 6 },

  // Menu breakdown
  breakdownSection: { paddingHorizontal: 14, paddingBottom: 8 },
  breakdownTitle: {
    fontSize: 13,
    fontWeight: '800',
    color: '#333',
    letterSpacing: 0.8,
    marginBottom: 10,
  },
  catRow: { flexDirection: 'row' },
  catChip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#eee',
    marginRight: 8,
  },
  catChipActive: { backgroundColor: '#495E57' },
  catChipText: { fontSize: 13, fontWeight: '600', color: '#555' },
  catChipTextActive: { color: '#F4CE14' },

  divider: { height: 1, backgroundColor: '#eee', marginHorizontal: 14, marginBottom: 4 },

  // Menu items
  menuItem: {
    flexDirection: 'row',
    padding: 16,
    alignItems: 'center',
  },
  menuItemInfo: { flex: 1, paddingRight: 12 },
  menuItemName: {
    fontSize: 16,
    fontWeight: '700',
    color: '#333',
    marginBottom: 4,
  },
  menuItemDesc: {
    fontSize: 13,
    color: '#777',
    lineHeight: 18,
    marginBottom: 6,
  },
  menuItemPrice: {
    fontSize: 15,
    fontWeight: '700',
    color: '#495E57',
  },
  menuItemImage: {
    width: 72,
    height: 72,
    borderRadius: 10,
    backgroundColor: '#f5f5f5',
    alignItems: 'center',
    justifyContent: 'center',
  },
  menuItemEmoji: { fontSize: 36 },
  separator: { height: 1, backgroundColor: '#f0f0f0', marginHorizontal: 16 },
  empty: { alignItems: 'center', padding: 30 },
  emptyText: { fontSize: 16, color: '#aaa' },
});
