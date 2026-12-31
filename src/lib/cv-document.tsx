import fs from "node:fs";
import path from "node:path";
import {
  Document,
  Font,
  Image,
  Page,
  StyleSheet,
  Text,
  View,
} from "@react-pdf/renderer";
import {
  copy,
  profile,
  projectLinks,
  type Locale,
  type ProjectId,
} from "@/lib/content";

const fontsDir = path.join(process.cwd(), "src", "fonts");
const photoSrc = {
  data: fs.readFileSync(path.join(process.cwd(), "public", "emmanuel-santos.jpg")),
  format: "jpg" as const,
};

Font.register({
  family: "Outfit",
  fonts: [
    { src: path.join(fontsDir, "Outfit-Regular.ttf"), fontWeight: 400 },
    { src: path.join(fontsDir, "Outfit-Medium.ttf"), fontWeight: 500 },
    { src: path.join(fontsDir, "Outfit-SemiBold.ttf"), fontWeight: 600 },
  ],
});

Font.register({
  family: "Fraunces",
  src: path.join(fontsDir, "Fraunces-SemiBold.ttf"),
  fontWeight: 600,
});

Font.registerHyphenationCallback((word) => [word]);

const colors = {
  ink: "#1c1915",
  muted: "#5f594f",
  ochre: "#b5792a",
  sage: "#3f6f5c",
  line: "#e6dccb",
  paper: "#fbf7f0",
  card: "#f3ece1",
  white: "#fffdf9",
};

const styles = StyleSheet.create({
  page: {
    backgroundColor: colors.paper,
    color: colors.ink,
    fontFamily: "Outfit",
    fontSize: 9.5,
    paddingTop: 28,
    paddingBottom: 36,
    paddingHorizontal: 32,
  },
  header: {
    flexDirection: "row",
    gap: 14,
    paddingBottom: 12,
    borderBottomWidth: 1.5,
    borderBottomColor: colors.ochre,
    marginBottom: 12,
  },
  photoWrap: {
    width: 68,
    height: 68,
    borderRadius: 8,
    overflow: "hidden",
    borderWidth: 1.5,
    borderColor: colors.ochre,
  },
  photo: {
    width: 68,
    height: 68,
    objectFit: "cover",
    objectPosition: "top",
  },
  headerText: {
    flex: 1,
    justifyContent: "center",
  },
  name: {
    fontFamily: "Fraunces",
    fontSize: 20,
    fontWeight: 600,
    color: colors.ink,
    lineHeight: 1.15,
  },
  role: {
    marginTop: 3,
    fontSize: 9.5,
    fontWeight: 500,
    color: colors.ochre,
  },
  contactLine: {
    marginTop: 5,
    fontSize: 8.5,
    color: colors.muted,
    lineHeight: 1.35,
  },
  section: {
    marginBottom: 11,
  },
  sectionTitle: {
    fontFamily: "Fraunces",
    fontSize: 12,
    fontWeight: 600,
    color: colors.ink,
    marginBottom: 6,
    paddingBottom: 2,
    borderBottomWidth: 0.6,
    borderBottomColor: colors.line,
  },
  body: {
    fontSize: 9.2,
    lineHeight: 1.4,
    color: colors.ink,
    marginBottom: 4,
  },
  skillGroup: {
    marginBottom: 5,
  },
  skillTitle: {
    fontSize: 8.4,
    fontWeight: 600,
    color: colors.sage,
    marginBottom: 1,
  },
  skillItems: {
    fontSize: 8.4,
    lineHeight: 1.35,
    color: colors.ink,
  },
  skillsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  skillCol: {
    width: "48%",
  },
  row: {
    flexDirection: "row",
    gap: 10,
    marginBottom: 7,
  },
  period: {
    width: 78,
    fontSize: 8,
    fontWeight: 600,
    color: colors.ochre,
    paddingTop: 1,
  },
  rowBody: {
    flex: 1,
  },
  itemTitle: {
    fontSize: 9.6,
    fontWeight: 600,
    color: colors.ink,
  },
  itemMeta: {
    marginTop: 1,
    fontSize: 8.2,
    color: colors.sage,
  },
  itemText: {
    marginTop: 2,
    fontSize: 8.5,
    lineHeight: 1.35,
    color: colors.muted,
  },
  twoCol: {
    flexDirection: "row",
    gap: 14,
  },
  col: {
    flex: 1,
  },
  compactItem: {
    marginBottom: 6,
  },
  link: {
    marginTop: 1,
    fontSize: 7.6,
    color: colors.ochre,
  },
  footer: {
    position: "absolute",
    left: 32,
    right: 32,
    bottom: 16,
    flexDirection: "row",
    justifyContent: "space-between",
    fontSize: 8,
    color: colors.muted,
  },
});

function cleanUrl(url: string) {
  return url.replace(/^https?:\/\//, "").replace(/\/$/, "");
}

function projectUrl(id: ProjectId) {
  const url = projectLinks[id];
  return url.startsWith("http://") || url.startsWith("https://") ? url : "";
}

export function CvDocument({ locale }: { locale: Locale }) {
  const t = copy[locale];

  return (
    <Document
      title={`${profile.name} — CV`}
      author={profile.name}
      language={locale}
    >
      <Page size="A4" style={styles.page}>
        <View style={styles.header}>
          <View style={styles.photoWrap}>
            {/* eslint-disable-next-line jsx-a11y/alt-text -- react-pdf Image has no alt prop */}
            <Image src={photoSrc} style={styles.photo} />
          </View>
          <View style={styles.headerText}>
            <Text style={styles.name}>{profile.name}</Text>
            <Text style={styles.role}>{t.heroEyebrow}</Text>
            <Text style={styles.contactLine}>
              {profile.email}  ·  {profile.phone}
              {"\n"}
              {profile.location[locale]}  ·  {profile.availability[locale]}
            </Text>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>{t.cvProfile}</Text>
          {t.aboutBody.map((paragraph) => (
            <Text key={paragraph} style={styles.body}>
              {paragraph}
            </Text>
          ))}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>{t.cvSkills}</Text>
          <View style={styles.skillsGrid}>
            {t.skillGroups.map((group) => (
              <View key={group.title} style={styles.skillCol} wrap={false}>
                <Text style={styles.skillTitle}>{group.title}</Text>
                <Text style={styles.skillItems}>{group.items.join(" · ")}</Text>
              </View>
            ))}
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>{t.cvExperience}</Text>
          {t.experience.map((item) => (
            <View key={`${item.org}-${item.role}`} style={styles.row} wrap={false}>
              <Text style={styles.period}>{item.period}</Text>
              <View style={styles.rowBody}>
                <Text style={styles.itemTitle}>{item.role}</Text>
                <Text style={styles.itemMeta}>{item.org}</Text>
                <Text style={styles.itemText}>{item.text}</Text>
              </View>
            </View>
          ))}
          <Text style={[styles.itemMeta, { marginTop: 2 }]}>
            {t.otherRolesTitle} : {t.otherRoles.join("  ·  ")}
          </Text>
        </View>

        <View style={styles.twoCol}>
          <View style={styles.col}>
            <Text style={styles.sectionTitle}>{t.cvEducation}</Text>
            {t.education.map((item) => (
              <View key={item.title} style={styles.compactItem} wrap={false}>
                <Text style={styles.period}>{item.period}</Text>
                <Text style={styles.itemTitle}>{item.title}</Text>
                <Text style={styles.itemMeta}>{item.place}</Text>
              </View>
            ))}
            <View style={styles.compactItem} wrap={false}>
              <Text style={styles.itemTitle}>{t.internshipTitle}</Text>
              <Text style={styles.itemText}>{t.internship}</Text>
            </View>
            <View style={styles.compactItem}>
              <Text style={styles.itemTitle}>{t.certsTitle}</Text>
              {t.certs.map((cert) => (
                <Text key={cert} style={styles.itemText}>
                  {cert}
                </Text>
              ))}
            </View>
            <View style={styles.compactItem}>
              <Text style={styles.itemTitle}>{t.languagesTitle}</Text>
              <Text style={styles.itemText}>{t.languages.join(" · ")}</Text>
            </View>
          </View>

          <View style={styles.col}>
            <Text style={styles.sectionTitle}>{t.cvAwards}</Text>
            {t.awards.map((award) => (
              <View key={award.title} style={styles.compactItem} wrap={false}>
                <Text style={styles.itemTitle}>{award.title}</Text>
                <Text style={styles.itemMeta}>{award.meta}</Text>
              </View>
            ))}
            <View style={{ marginTop: 8 }}>
              <Text style={styles.sectionTitle}>{t.cvLinks}</Text>
              <Text style={styles.itemText}>
                {t.cvMlLab} : {cleanUrl(profile.mlLab)}
              </Text>
              <Text style={styles.itemText}>{t.refsNote}</Text>
            </View>
          </View>
        </View>

        <View style={[styles.section, { marginTop: 8 }]}>
          <Text style={styles.sectionTitle}>{t.cvProjects}</Text>
          {t.projects.map((project) => {
            const url = projectUrl(project.id);
            return (
              <View key={project.id} style={styles.compactItem} wrap={false}>
                <Text style={styles.itemTitle}>
                  {project.title}
                  <Text style={styles.itemMeta}>  ·  {project.tag}</Text>
                </Text>
                <Text style={styles.itemText}>{project.text}</Text>
                {url ? <Text style={styles.link}>{cleanUrl(url)}</Text> : null}
              </View>
            );
          })}
        </View>

        <View style={styles.footer} fixed>
          <Text>{profile.name}</Text>
          <Text
            render={({ pageNumber, totalPages }) =>
              `${pageNumber} / ${totalPages}`
            }
          />
        </View>
      </Page>
    </Document>
  );
}
