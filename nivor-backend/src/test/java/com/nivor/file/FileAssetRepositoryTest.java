package com.nivor.file;

import static org.assertj.core.api.Assertions.assertThat;

import com.nivor.project.Project;
import com.nivor.user.User;
import jakarta.persistence.EntityManager;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.jdbc.AutoConfigureTestDatabase;
import org.springframework.boot.test.autoconfigure.orm.jpa.DataJpaTest;
import org.springframework.data.domain.PageRequest;
import org.springframework.test.context.DynamicPropertyRegistry;
import org.springframework.test.context.DynamicPropertySource;
import org.springframework.test.context.TestExecutionListeners;
import org.springframework.test.context.support.DependencyInjectionTestExecutionListener;
import org.springframework.test.context.transaction.TransactionalTestExecutionListener;

@DataJpaTest
@AutoConfigureTestDatabase(replace = AutoConfigureTestDatabase.Replace.NONE)
@TestExecutionListeners({DependencyInjectionTestExecutionListener.class, TransactionalTestExecutionListener.class})
class FileAssetRepositoryTest {
    @Autowired EntityManager em;
    @Autowired FileAssetRepository files;
    private long userId;
    private long projectId;

    @DynamicPropertySource
    static void database(DynamicPropertyRegistry properties) {
        properties.add("spring.datasource.url", () -> System.getenv().getOrDefault(
                "NIVOR_TEST_DB_URL", "jdbc:h2:mem:file-filters;MODE=PostgreSQL;DB_CLOSE_DELAY=-1"));
        properties.add("spring.datasource.driver-class-name", () -> System.getenv().containsKey("NIVOR_TEST_DB_URL")
                ? "org.postgresql.Driver" : "org.h2.Driver");
        properties.add("spring.datasource.username", () -> System.getenv().getOrDefault("NIVOR_TEST_DB_USER", "sa"));
        properties.add("spring.datasource.password", () -> System.getenv().getOrDefault("NIVOR_TEST_DB_PASSWORD", ""));
        properties.add("spring.jpa.hibernate.ddl-auto", () -> "create-drop");
    }

    @BeforeEach
    void seed() {
        User user = new User("File test", "file-filter@example.test", "test-hash");
        em.persist(user);
        Project project = BeanUtils.instantiateClass(Project.class);
        project.setUser(user);
        project.setName("Planning");
        em.persist(project);
        add(user, project, "Meeting notes.txt", "TEXT");
        add(user, null, "Budget.csv", "CSV");
        em.flush();
        userId = user.getId();
        projectId = project.getId();
        em.clear();
    }

    private void add(User user, Project project, String name, String category) {
        FileAsset file = new FileAsset();
        file.setUser(user);
        file.setProject(project);
        file.setOriginalName(name);
        file.setStoredName(name);
        file.setStorageKey(name);
        file.setMimeType("text/plain");
        file.setSize(10);
        file.setCategory(category);
        em.persist(file);
    }

    private int count(String search, String category, Long project) {
        return files.searchOwned(userId, search, category, project, PageRequest.of(0, 20)).getContent().size();
    }

    @Test
    void optionalFiltersWorkIndividuallyAndTogether() {
        assertThat(count(null, null, null)).isEqualTo(2);
        assertThat(count("", "", null)).isEqualTo(2);
        assertThat(count("meeting", null, null)).isEqualTo(1);
        assertThat(count(null, "text", null)).isEqualTo(1);
        assertThat(count(null, null, projectId)).isEqualTo(1);
        assertThat(count("meeting", "text", projectId)).isEqualTo(1);
        assertThat(count("budget", "text", projectId)).isZero();
    }
}
