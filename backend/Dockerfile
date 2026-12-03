# API image for Render (or any Docker host). Build: docker build -t vciu-api backend
FROM eclipse-temurin:25-jdk AS build
WORKDIR /app
# Dependencies first, so code changes reuse the cached layer.
COPY mvnw pom.xml ./
COPY .mvn .mvn
RUN chmod +x mvnw && ./mvnw -q dependency:go-offline
COPY src src
RUN ./mvnw -q -DskipTests package

FROM eclipse-temurin:25-jre
WORKDIR /app
RUN useradd --system --no-create-home vciu
COPY --from=build /app/target/enrollment-0.0.1-SNAPSHOT.jar app.jar
USER vciu
# Render sends traffic to port 10000; the free plan has 512 MB of memory.
ENV SERVER_PORT=10000 \
    JAVA_TOOL_OPTIONS="-XX:MaxRAMPercentage=75"
EXPOSE 10000
ENTRYPOINT ["java", "-jar", "app.jar"]
